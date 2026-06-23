import React from 'react';

const CalendarGrid = ({
  calendarDays,
  onDayPress,
}) => {
  const getDayClassName = (day) => {
    let classes = "w-12 h-12 rounded-lg flex justify-center items-center m-1 cursor-pointer transition-colors relative ";
    
    if (!day.isCurrentMonth) {
      classes += "bg-transparent opacity-40 border-transparent ";
    } else {
      if (day.hasAppointments) {
        classes += "bg-green-500 ";
      } else if (day.isWeekend) {
        classes += "bg-blue-500 ";
      } else {
        classes += day.isSelected ? "bg-blue-500/60 " : "bg-blue-500/40 ";
      }

      if (day.isSelected) {
        classes += "border-2 border-gray-800 ";
      } else {
        classes += "border-2 border-transparent ";
      }
    }
    return classes;
  };

  const getDayTextClassName = (day) => {
    let classes = "text-sm m-0 ";
    if (!day.isCurrentMonth) {
      classes += "text-gray-500 ";
    } else if (day.isSelected || day.hasAppointments || day.isWeekend) {
      classes += "text-white ";
    } else if (day.isToday) {
      classes += "text-blue-500 ";
    } else {
      classes += "text-gray-800 ";
    }

    if (day.isSelected || day.isToday) {
      classes += "font-bold ";
    } else {
      classes += "font-normal ";
    }
    return classes;
  };

  return (
    <div className="rounded-lg p-2 mb-4 shadow-sm bg-white border border-gray-200">
      {Array.from({ length: Math.ceil(calendarDays.length / 7) }, (_, weekIndex) => (
        <div key={weekIndex} className="flex justify-around">
          {calendarDays.slice(weekIndex * 7, (weekIndex + 1) * 7).map((day, dayIndex) => (
            <button
              type="button"
              key={`${weekIndex}-${dayIndex}`}
              className={getDayClassName(day)}
              onClick={() => onDayPress(day)}
            >
              <span className={getDayTextClassName(day)}>
                {day.date}
              </span>
              {day.hasAppointments && (
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex justify-center items-center text-white text-[10px] font-bold bg-red-500">
                  {day.appointmentCount > 9 ? '9+' : day.appointmentCount}
                </div>
              )}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
};

export default CalendarGrid;