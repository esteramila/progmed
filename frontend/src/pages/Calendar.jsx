import React, { useState, useEffect } from 'react';
import { MdCalendarMonth, MdChevronLeft, MdChevronRight, MdAddBox } from 'react-icons/md';
import CalendarGrid from '../components/CalendarGrid';
import AppointmentsListModal from '../components/AppointmentsListModal';
import AppointmentDetailsModal from '../components/AppointmentDetailsModal';

const Calendar = () => {
  // Pure visual date tracker
  const [currentDate, setCurrentDate] = useState(new Date());
  const [calendarDays, setCalendarDays] = useState([]);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedDayAppointments, setSelectedDayAppointments] = useState([]);
  
  // Presentation Modals State
  const [showAppointmentsModal, setShowAppointmentsModal] = useState(false);
  const [showAppointmentDetailsModal, setShowAppointmentDetailsModal] = useState(false);
  const [selectedAppointmentDetail, setSelectedAppointmentDetail] = useState(null);

  // Static mockup state to display interactive green markers on the grid layout
  const [appointments] = useState([
    { id: '1', appointment_date: `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-15`, patient_name: 'John Doe', time: '10:00 AM', structural_type: 'General Checkup' },
    { id: '2', appointment_date: `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-15`, patient_name: 'Jane Smith', time: '11:30 AM', structural_type: 'Cardiology Follow-up' },
    { id: '3', appointment_date: `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-18`, patient_name: 'Alex Ardelean', time: '02:00 PM', structural_type: 'Consultation' }
  ]);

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

  const handleOpenNewAppointment = () => {
    const targetDate = selectedDay?.fullDate || new Date().toISOString().split('T')[0];
    window.alert(`UI Action Triggered: Navigate to create appointment for date: ${targetDate}`);
  };

  const handleEditAppointment = (appointment) => {
    setSelectedAppointmentDetail(appointment);
    setShowAppointmentDetailsModal(true);
  };

  const toLocalYMD = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  const generateCalendarDays = (date, appointmentsList) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Previous month layout filler components
    for (let i = 0; i < startingDayOfWeek; i++) {
      const prevDate = new Date(year, month, -startingDayOfWeek + i + 1);
      const fullDate = toLocalYMD(prevDate);
      const dayAppointments = appointmentsList.filter(apt => apt.appointment_date === fullDate);
      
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
    
    // Current active grid days
    for (let day = 1; day <= lastDay.getDate(); day++) {
      const currentMonthDate = new Date(year, month, day);
      const fullDate = toLocalYMD(currentMonthDate);
      const dayAppointments = appointmentsList.filter(apt => apt.appointment_date === fullDate);
      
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
    
    // Future trailing filler cells
    const totalCells = Math.ceil(days.length / 7) * 7;
    const initialLen = days.length;                
    for (let i = 0; i < totalCells - initialLen; i++) {
      const dayNumber = i + 1;                      
      const nextDate  = new Date(year, month + 1, dayNumber);

      days.push({
        date: dayNumber,
        fullDate: toLocalYMD(nextDate),
        isCurrentMonth: false,
        isToday: isToday(nextDate),
        isWeekend: isWeekend(nextDate),
        hasAppointments: false,
        appointmentCount: 0,
        isSelected: false,
      });
    }
    
    return days;
  };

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
    const dayAppointments = appointments.filter(apt => apt.appointment_date === day.fullDate);
    setSelectedDayAppointments(dayAppointments);
    setShowAppointmentsModal(true);
  };

  useEffect(() => {
    const days = generateCalendarDays(currentDate, appointments);
    setCalendarDays(days);
  }, [currentDate, selectedDay]);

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

        {/* Head Branding */}
        <div className="flex flex-col items-center mb-6 mt-2">
          <MdCalendarMonth size={50} className="text-blue-500" />
          <h1 className="text-3xl font-bold mt-2 m-0 text-gray-800">Calendar</h1>
          <p className="text-base mt-1 m-0 text-gray-500">Manage your appointments</p>
        </div>

        {/* Controller Bar */}
        <div className="flex justify-between items-center mb-4">
          <button type="button" onClick={goToPreviousMonth} className="p-2 cursor-pointer bg-transparent border-none">
            <MdChevronLeft size={30} className="text-blue-500" />
          </button>
          <h2 className="text-xl font-semibold m-0 text-gray-800">{getMonthName(currentDate)}</h2>
          <button type="button" onClick={goToNextMonth} className="p-2 cursor-pointer bg-transparent border-none">
            <MdChevronRight size={30} className="text-blue-500" />
          </button>
        </div>

        {/* Informative Color Key Layout */}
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

        {/* Header Grid Elements */}
        <div className="flex justify-around mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="w-12 flex justify-center items-center">
              <span className="text-sm font-medium text-gray-500">{day}</span>
            </div>
          ))}
        </div>

        {/* Matrix Renderer */}
        <CalendarGrid
          loading={false}
          calendarDays={calendarDays}
          selectedDay={selectedDay}
          onDayPress={handleDayPress}
        />
      </div>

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
        onAppointmentSelect={handleEditAppointment}
      />

      <AppointmentDetailsModal
        isOpen={showAppointmentDetailsModal}
        onClose={() => setShowAppointmentDetailsModal(false)}
        appointmentData={selectedAppointmentDetail}
        onEdit={(data) => {
          setShowAppointmentDetailsModal(false);
          window.alert(`UI Action Triggered: Edit active data record wrapper.`);
        }}
      />
    </div>
  );
};

export default Calendar;