import React, { useMemo, useEffect } from 'react';
import { Field, SelectField } from './ui/FormUI';
// Adjust the import path based on your folder structure
import { useAppointments } from '../hooks/useAppointments'; 

const AppointmentForm = ({ formData, setFormData, doctors = [], patients = [] }) => {
  // Initialize the useAppointments hook
  const { appointments: doctorAppointments, getDoctorAppointments } = useAppointments();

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

    // Map booked appointments for the selected date into start/end minute ranges
    const bookedRanges = doctorAppointments
      .filter(apt => {
        // Exclude cancelled appointments (if your API uses statuses)
        if (apt.status === 'CANCELLED') return false; 
        
        // Extract "YYYY-MM-DD" from "2026-07-02T11:00:00.000Z"
        const aptDateStr = apt.appointmentDate?.substring(0, 10);
        return aptDateStr === formData.appointmentDate;
      })
      .map(apt => {
        // Extract "HH:MM" strictly from the UTC strings
        const startStr = apt.startTime.substring(11, 16);
        const endStr = apt.endTime.substring(11, 16);
        
        const [startH, startM] = startStr.split(':').map(Number);
        const [endH, endM] = endStr.split(':').map(Number);
        
        return {
          startMin: (startH * 60) + startM,
          endMin: (endH * 60) + endM
        };
      });

    // Find the doctor's schedules for this specific day
    const dailySchedules = selectedDoctor.schedules?.filter(s => s.day === dayOfWeek) || [];
    const slots = [];

    dailySchedules.forEach(schedule => {
      const startStr = schedule.startTime.substring(11, 16);
      const endStr = schedule.endTime.substring(11, 16);

      const [startH, startM] = startStr.split(':').map(Number);
      const [endH, endM] = endStr.split(':').map(Number);

      let currentMin = (startH * 60) + startM;
      const scheduleEndMin = (endH * 60) + endM;

      // Increment by service duration to generate slots
      while (currentMin + duration <= scheduleEndMin) {
        const slotStartMin = currentMin;
        const slotEndMin = currentMin + duration;

        // Check if the proposed slot overlaps with any booked appointments
        // Two intervals [A, B] and [C, D] overlap if (A < D) AND (B > C)
        const isOverlapping = bookedRanges.some(booked => {
          return (slotStartMin < booked.endMin) && (slotEndMin > booked.startMin);
        });

        // Only add the slot if it doesn't conflict
        if (!isOverlapping) {
          const slotStartH = String(Math.floor(slotStartMin / 60)).padStart(2, '0');
          const slotStartM = String(slotStartMin % 60).padStart(2, '0');
          
          const slotEndH = String(Math.floor(slotEndMin / 60)).padStart(2, '0');
          const slotEndM = String(slotEndMin % 60).padStart(2, '0');

          slots.push({
            start: `${slotStartH}:${slotStartM}`,
            end: `${slotEndH}:${slotEndM}`
          });
        }

        currentMin += duration; // Move to the next slot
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
        label="Patient Records Profile"
        placeholder="Select a patient..."
        value={formData.patientId}
        onChange={handlePatientChange}
        options={patientOptions}
      />

      <Field 
        label="Appointment Date"
        type="date"
        value={formData.appointmentDate}
        onChangeText={handleDateChange}
      />

      <SelectField 
        label="Service Selection"
        placeholder={formData.doctorId ? 'Select a medical service...' : 'Please select a doctor first'}
        value={formData.serviceId}
        onChange={handleServiceChange}
        options={serviceOptions}
        disabled={!formData.doctorId}
      />

      <Field 
        label="Consultation Notes"
        placeholder="Describe symptoms or reasons for registration..."
        value={formData.notes || ''}
        onChangeText={(val) => setFormData(prev => ({ ...prev, notes: val }))}
        multiline
        numberOfLines={3}
      />

      {/* Time Slots Selection Area */}
      {formData.serviceId && formData.appointmentDate && (
        <div className="mb-2 mt-2">
          <p className="text-sm font-medium mb-1 m-0 text-gray-800">Available Time Slots</p>
          
          {availableTimeSlots.length > 0 ? (
            <>
              <p className="text-xs mb-3 m-0 text-gray-500">
                Select an operational window for your checkup setup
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
    </div>
  );
};

export default AppointmentForm;