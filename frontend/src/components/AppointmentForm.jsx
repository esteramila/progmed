import React, { useMemo, useEffect } from 'react';
import { Field, SelectField } from './ui/FormUI';
// Adjust the import path based on your folder structure
import { useAppointments } from '../hooks/useAppointments'; 

// Helper object to sort days logically (Monday -> Sunday)
const DAY_ORDER = {
  'MONDAY': 1, 'TUESDAY': 2, 'WEDNESDAY': 3, 'THURSDAY': 4,
  'FRIDAY': 5, 'SATURDAY': 6, 'SUNDAY': 7
};

const AppointmentForm = ({ formData, setFormData, doctors = [], patients = [] }) => {
  const { appointments: doctorAppointments, getDoctorAppointments } = useAppointments();

  // parse userProfile from localstorage
  let userRole = null;
  let currentPatientId = null;

  const userProfileStr = localStorage.getItem('userProfile');
  if (userProfileStr) {
    try {
      const userProfile = JSON.parse(userProfileStr);
      userRole = userProfile.role;
      
      if (userRole === 'PATIENT' && userProfile.patient) {
        currentPatientId = userProfile.patient.id; 
      }
    } catch (error) {
      console.error("Error parsing userProfile from localStorage:", error);
    }
  }

  const isPatientUser = userRole === 'PATIENT';

  // Pre-fill the patientId automatically if the logged-in user is a PATIENT
  useEffect(() => {
    if (isPatientUser && currentPatientId && formData.patientId !== currentPatientId) {
      setFormData(prev => ({
        ...prev,
        patientId: currentPatientId
      }));
    }
  }, [isPatientUser, currentPatientId, setFormData, formData.patientId]);

  // Fetch appointments whenever the selected doctor changes
  useEffect(() => {
    if (formData.doctorId) {
      getDoctorAppointments(formData.doctorId).catch(err => {
        console.error("Failed to fetch doctor's appointments:", err);
      });
    }
  }, [formData.doctorId, getDoctorAppointments]);

  // Find the actual doctor object to access nested services and schedules
  const selectedDoctor = doctors.find(d => d.id === Number(formData.doctorId));

  // Dynamically calculate time slots based on schedules, duration, and existing appointments
  const availableTimeSlots = useMemo(() => {
    if (!formData.doctorId || !formData.appointmentDate || !formData.serviceId || !selectedDoctor) {
      return [];
    }

    const selectedService = selectedDoctor.services?.find(s => s.id === formData.serviceId);
    if (!selectedService || !selectedService.duration) return [];

    const duration = selectedService.duration;

    // Parse selected date to find the day of the week
    const [year, month, day] = formData.appointmentDate.split('-');
    const dateObj = new Date(year, month - 1, day);
    const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    const dayOfWeek = days[dateObj.getDay()];

    // Map booked appointments into start/end minute ranges AND sort them chronologically
    const bookedRanges = doctorAppointments
      .filter(apt => {
        if (apt.status === 'CANCELLED') return false; 
        const aptDateStr = apt.appointmentDate?.substring(0, 10);
        return aptDateStr === formData.appointmentDate;
      })
      .map(apt => {
        const startStr = apt.startTime.substring(11, 16);
        const endStr = apt.endTime.substring(11, 16);
        
        const [startH, startM] = startStr.split(':').map(Number);
        const [endH, endM] = endStr.split(':').map(Number);
        
        return {
          startMin: (startH * 60) + startM,
          endMin: (endH * 60) + endM
        };
      })
      .sort((a, b) => a.startMin - b.startMin); // Sort to ensure we hit the earliest overlap first

    // find doctor schedules for this specific day
    const dailySchedules = selectedDoctor.schedules?.filter(s => s.day === dayOfWeek) || [];
    const slots = [];

    dailySchedules.forEach(schedule => {
      const startStr = schedule.startTime.substring(11, 16);
      const endStr = schedule.endTime.substring(11, 16);

      const [startH, startM] = startStr.split(':').map(Number);
      const [endH, endM] = endStr.split(':').map(Number);

      let currentMin = (startH * 60) + startM;
      const scheduleEndMin = (endH * 60) + endM;

      // increment by service duration to generate slots
      while (currentMin + duration <= scheduleEndMin) {
        const slotStartMin = currentMin;
        const slotEndMin = currentMin + duration;

        // NEW: Instead of a boolean, find the specific appointment that is blocking us
        const overlappingBooking = bookedRanges.find(booked => {
          return (slotStartMin < booked.endMin) && (slotEndMin > booked.startMin);
        });

        if (!overlappingBooking) {
          const slotStartH = String(Math.floor(slotStartMin / 60)).padStart(2, '0');
          const slotStartM = String(slotStartMin % 60).padStart(2, '0');
          
          const slotEndH = String(Math.floor(slotEndMin / 60)).padStart(2, '0');
          const slotEndM = String(slotEndMin % 60).padStart(2, '0');

          slots.push({
            start: `${slotStartH}:${slotStartM}`,
            end: `${slotEndH}:${slotEndM}`
          });
          
          // No overlap, safely advance the cursor by the duration of the current service
          currentMin += duration;
        } else {
          // NEW: Overlap detected! Fast-forward the cursor to the exact end time 
          // of the appointment blocking this slot, allowing varied durations to coexist seamlessly.
          currentMin = overlappingBooking.endMin;
        }
      }
    });

    return slots;
  }, [formData.doctorId, formData.appointmentDate, formData.serviceId, selectedDoctor, doctorAppointments]);

  // Handlers
  const handleDoctorChange = (e) => {
    const selectedId = e.target.value;
    setFormData(prev => ({ 
      ...prev, 
      doctorId: selectedId ? Number(selectedId) : '',
      serviceId: '', 
      startTime: '', 
      endTime: ''
    }));
  };

  const handlePatientChange = (e) => {
    const selectedId = e.target.value;
    setFormData(prev => ({
      ...prev,
      patientId: selectedId ? Number(selectedId) : ''
    }));
  };

  const handleServiceChange = (e) => {
    const selectedId = e.target.value;
    setFormData(prev => ({
      ...prev,
      serviceId: selectedId ? Number(selectedId) : '',
      startTime: '', 
      endTime: ''
    }));
  };

  const handleDateChange = (val) => {
    setFormData(prev => ({ 
      ...prev, 
      appointmentDate: val,
      startTime: '', 
      endTime: '' 
    }));
  };

  // Map real backend data for the select fields
  const doctorOptions = doctors.map(doc => ({
    value: doc.id,
    label: `Dr. ${doc.firstName} ${doc.lastName} — ${doc.location?.city || 'N/A'}`
  }));

  const patientOptions = patients.map(pat => ({
    value: pat.id,
    label: `${pat.firstName} ${pat.lastName}`
  }));

  const serviceOptions = selectedDoctor?.services?.map(srv => ({
    value: srv.id,
    label: `${srv.name} (${srv.duration} min) — ${srv.price} RON`
  })) || [];

  return (
    <div className="flex flex-col gap-2">
      <SelectField 
        label="Doctor"
        placeholder="Select a practitioner..."
        value={formData.doctorId}
        onChange={handleDoctorChange}
        options={doctorOptions}
      />

      <SelectField 
        label="Patient"
        placeholder="Select a patient..."
        value={formData.patientId}
        onChange={handlePatientChange}
        options={patientOptions} // disabled if PATIENT
        disabled={isPatientUser} 
      />

      <Field 
        label="Date"
        type="date"
        value={formData.appointmentDate}
        onChangeText={handleDateChange}
      />

      {/* --- DOCTOR'S SCHEDULE UI BLOCK --- */}
      {selectedDoctor && selectedDoctor.schedules && selectedDoctor.schedules.length > 0 && (
        <div className="mb-2 p-3 bg-blue-50 border border-blue-100 rounded-md">
          <p className="text-sm font-semibold text-blue-900 mb-1 mt-0">Working Hours</p>
          <ul className="text-xs text-blue-800 m-0 pl-4 list-disc">
            {[...selectedDoctor.schedules]
              .sort((a, b) => (DAY_ORDER[a.day] || 8) - (DAY_ORDER[b.day] || 8))
              .map((sched, idx) => {
                const startStr = sched.startTime.substring(11, 16);
                const endStr = sched.endTime.substring(11, 16);
                return (
                  <li key={idx} className="mb-1">
                    <span className="font-medium capitalize">{sched.day.toLowerCase()}</span>: {startStr} – {endStr}
                  </li>
                );
              })}
          </ul>
        </div>
      )}
      {/* --------------------------------- */}

      <SelectField 
        label="Service"
        placeholder={formData.doctorId ? 'Select a medical service...' : 'Please select a doctor first'}
        value={formData.serviceId}
        onChange={handleServiceChange}
        options={serviceOptions}
        disabled={!formData.doctorId}
      />

      {/* Time Slots Selection Area */}
      {formData.serviceId && formData.appointmentDate && (
        <div className="mb-2 mt-2">
          <p className="text-sm font-medium mb-1 m-0 text-gray-800">Available Time Slots</p>
          
          {availableTimeSlots.length > 0 ? (
            <>
              <p className="text-xs mb-3 m-0 text-gray-500">
                Select a timeslot that fits your schedule.
              </p>
              <div className="flex flex-wrap gap-2">
                {availableTimeSlots.map(({ start, end }) => {
                  const activeFocusToken = start === formData.startTime && end === formData.endTime;
                  return (
                    <button
                      type="button"
                      key={`${start}-${end}`}
                      onClick={() => setFormData(prev => ({ ...prev, startTime: start, endTime: end }))}
                      className={`px-3 py-2 rounded-lg border text-sm cursor-pointer transition-colors ${
                        activeFocusToken 
                          ? 'bg-blue-500 border-blue-500 text-white' 
                          : 'bg-gray-50 border-gray-200 text-gray-800 hover:bg-gray-100'
                      }`}
                    >
                      {start} – {end}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <p className="text-xs italic mb-3 m-0 text-red-500">
              No available time slots found for the selected date. It may be fully booked.
            </p>
          )}
        </div>
      )}

      <Field 
        label="Consultation Notes"
        placeholder="Describe symptoms or reasons for registration..."
        value={formData.notes || ''}
        onChangeText={(val) => setFormData(prev => ({ ...prev, notes: val }))}
        multiline
        numberOfLines={3}
      />
    </div>
  );
};

export default AppointmentForm;