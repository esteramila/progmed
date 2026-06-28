import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdCalendarMonth, MdChevronLeft, MdChevronRight } from 'react-icons/md';
import CalendarGrid from '../components/CalendarGrid';
import AppointmentsListModal from '../components/AppointmentsListModal';
import AppointmentDetailsModal from '../components/AppointmentDetailsModal';
import PatientDetailsModal from '../components/PatientDetailsModal'; // Added Import

// Import hooks
import { useAuth } from '../hooks/useAuth';
import { useAppointments } from '../hooks/useAppointments';

const Calendar = () => {
  const navigate = useNavigate();

  // Consume Hooks
  const { user } = useAuth();
  const { appointments, getDoctorAppointments, loading } = useAppointments();

  // Local State
  const [currentDate, setCurrentDate] = useState(new Date());
  const [calendarDays, setCalendarDays] = useState([]);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedDayAppointments, setSelectedDayAppointments] = useState([]);
  
  const [showAppointmentsModal, setShowAppointmentsModal] = useState(false);
  const [showAppointmentDetailsModal, setShowAppointmentDetailsModal] = useState(false);
  const [selectedAppointmentDetail, setSelectedAppointmentDetail] = useState(null);
  
  // New state for PatientDetailsModal
  const [showPatientDetailsModal, setShowPatientDetailsModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Fetch real appointments on mount based on the logged-in doctor
  useEffect(() => {
    // Resolve user profile (prefer hook state, fallback to local storage)
    const currentUser = user || (localStorage.getItem('userProfile') ? JSON.parse(localStorage.getItem('userProfile')) : null);
    
    if (currentUser) {
      // Determine the correct ID. Adjust priority based on your exact user profile shape.
      const doctorId = currentUser.doctor?.id || currentUser.doctorId || currentUser.id;
      
      if (doctorId) {
        getDoctorAppointments(doctorId).catch(err => {
          console.error("Failed to fetch doctor's calendar appointments:", err);
        });
      }
    }
  }, [user, getDoctorAppointments]);

  const getMonthName = (date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isWeekend = (date) => {
    const day = date.getDay();
    return day === 0 || day === 6;
  };

  // Navigate to edit page passing the appointment data directly through router state
  const handleEditAppointmentRoute = (appointmentData) => {
    setShowAppointmentDetailsModal(false);
    setShowAppointmentsModal(false);
    navigate('/progmed/edit-appointment', { state: appointmentData });
  };

  const handleViewAppointmentDetails = (appointment) => {
    setSelectedAppointmentDetail(appointment);
    setShowAppointmentDetailsModal(true);
  };

  // New handler for opening patient details
  const handleViewPatientDetails = (patientData) => {
    setSelectedPatient(patientData);
    setShowPatientDetailsModal(true);
  };

  const toLocalYMD = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  const generateCalendarDays = useCallback((date, appointmentsList = []) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Helper to check for appointments on a specific YYYY-MM-DD
    const getAppointmentsForDate = (fullDate) => {
      return appointmentsList.filter(apt => {
        if (!apt.appointmentDate || apt.status === 'CANCELLED' || apt.status === 'CANCELED') return false;
        // Extract YYYY-MM-DD from ISO string (e.g., "2026-07-15T00:00:00.000Z")
        const aptDate = apt.appointmentDate.split('T')[0];
        return aptDate === fullDate;
      });
    };

    for (let i = 0; i < startingDayOfWeek; i++) {
      const prevDate = new Date(year, month, -startingDayOfWeek + i + 1);
      const fullDate = toLocalYMD(prevDate);
      const dayAppointments = getAppointmentsForDate(fullDate);
      
      days.push({
        date: prevDate.getDate(),
        fullDate,
        isCurrentMonth: false,
        isToday: isToday(prevDate),
        isWeekend: isWeekend(prevDate),
        hasAppointments: dayAppointments.length > 0,
        appointmentCount: dayAppointments.length,
        isSelected: selectedDay?.fullDate === fullDate 
      });
    }
    
    for (let day = 1; day <= lastDay.getDate(); day++) {
      const currentMonthDate = new Date(year, month, day);
      const fullDate = toLocalYMD(currentMonthDate);
      const dayAppointments = getAppointmentsForDate(fullDate);
      
      days.push({
        date: day,
        fullDate,
        isCurrentMonth: true,
        isToday: isToday(currentMonthDate),
        isWeekend: isWeekend(currentMonthDate),
        hasAppointments: dayAppointments.length > 0,
        appointmentCount: dayAppointments.length,
        isSelected: selectedDay?.fullDate === fullDate 
      });
    }
    
    const totalCells = Math.ceil(days.length / 7) * 7;
    const initialLen = days.length;                
    for (let i = 0; i < totalCells - initialLen; i++) {
      const dayNumber = i + 1;                      
      const nextDate  = new Date(year, month + 1, dayNumber);
      const fullDate = toLocalYMD(nextDate);
      const dayAppointments = getAppointmentsForDate(fullDate);

      days.push({
        date: dayNumber,
        fullDate,
        isCurrentMonth: false,
        isToday: isToday(nextDate),
        isWeekend: isWeekend(nextDate),
        hasAppointments: dayAppointments.length > 0,
        appointmentCount: dayAppointments.length,
        isSelected: false,
      });
    }
    
    return days;
  }, [selectedDay]);

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
    setSelectedDay(null); 
    setSelectedDayAppointments([]); 
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
    setSelectedDay(null); 
    setSelectedDayAppointments([]); 
  };

  const handleDayPress = (day) => {
    setSelectedDay(day);
    // Filter active appointments for this day from real API state
    const dayAppointments = appointments.filter(apt => {
      if (!apt.appointmentDate || apt.status === 'CANCELLED' || apt.status === 'CANCELED') return false;
      return apt.appointmentDate.split('T')[0] === day.fullDate;
    });
    setSelectedDayAppointments(dayAppointments);
    setShowAppointmentsModal(true);
  };

  // Re-generate grid whenever the month changes, selected day changes, or the real appointments array updates
  useEffect(() => {
    const days = generateCalendarDays(currentDate, appointments);
    setCalendarDays(days);
  }, [currentDate, selectedDay, appointments, generateCalendarDays]);

  const formatSelectedDate = (day) => {
    if (!day || !day.fullDate) return '';
    const [y, m, d] = day.fullDate.split('-').map(Number);   
    const localDate  = new Date(y, m - 1, d);                
    return localDate.toLocaleDateString('en-US', { 
      weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
    });
  };

  return (
    <div className="flex flex-col min-h-screen relative font-sans bg-gray-50">
      <div className="flex-1 px-4 pt-6 overflow-y-auto pb-24 max-w-2xl mx-auto w-full">
        
        <div className="flex flex-col items-center mb-6 mt-2">
          <MdCalendarMonth size={50} className="text-blue-500" />
          <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Calendar</h1>
          <p className="text-base mt-1 m-0 text-gray-500">Manage your appointments</p>
        </div>

        <div className="flex justify-between items-center mb-4">
          <button type="button" onClick={goToPreviousMonth} className="p-2 cursor-pointer bg-transparent border-none focus:outline-none">
            <MdChevronLeft size={30} className="text-blue-500 hover:text-blue-600 transition-colors" />
          </button>
          
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-semibold m-0 text-gray-800">{getMonthName(currentDate)}</h2>
            {loading && <span className="text-xs text-gray-400 animate-pulse">(Updating...)</span>}
          </div>
          
          <button type="button" onClick={goToNextMonth} className="p-2 cursor-pointer bg-transparent border-none focus:outline-none">
            <MdChevronRight size={30} className="text-blue-500 hover:text-blue-600 transition-colors" />
          </button>
        </div>

        <div className="pb-4 pt-2">
          <div className="flex justify-around items-center rounded-lg p-3 shadow-sm bg-white border border-gray-200">
            <div className="flex flex-col items-center">
              <div className="w-4 h-4 rounded mb-1 bg-blue-500/40" />
              <span className="text-xs text-gray-500">Working</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-4 h-4 rounded mb-1 bg-blue-500" />
              <span className="text-xs text-gray-500">Weekend</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-4 h-4 rounded mb-1 bg-green-500" />
              <span className="text-xs text-gray-500">Appointments</span>
            </div>
          </div>
        </div>

        <div className="flex justify-around mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="w-12 flex justify-center items-center">
              <span className="text-sm font-medium text-gray-500">{day}</span>
            </div>
          ))}
        </div>

        <CalendarGrid
          calendarDays={calendarDays}
          selectedDay={selectedDay}
          onDayPress={handleDayPress}
        />
      </div>

      {/* Renders list of appointments for the day */}
      <AppointmentsListModal
        isOpen={showAppointmentsModal}
        onClose={() => {
          setShowAppointmentsModal(false);
          setSelectedDay(null);
          setSelectedDayAppointments([]);
        }}
        selectedDay={selectedDay}
        appointments={selectedDayAppointments}
        formatSelectedDate={formatSelectedDate}
        onAppointmentSelect={handleViewAppointmentDetails} // Intermediary view step
      />

      {/* Renders the specific details of a single appointment */}
      <AppointmentDetailsModal
        isOpen={showAppointmentDetailsModal}
        onClose={() => setShowAppointmentDetailsModal(false)}
        appointmentData={selectedAppointmentDetail}
        onEdit={() => handleEditAppointmentRoute(selectedAppointmentDetail)}
        onPatientClick={handleViewPatientDetails} // Passed down to open the patient modal
      />

      {/* Renders the specific details of a patient */}
      <PatientDetailsModal
        isOpen={showPatientDetailsModal}
        onClose={() => setShowPatientDetailsModal(false)}
        patientData={selectedPatient}
      />
    </div>
  );
};

export default Calendar;