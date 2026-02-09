import React, { useState } from 'react';
import {styles} from '../../styles/dashboardstyles';

export default function CalendarWidget() {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const changeMonth = (direction) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + direction, 1));
  };

  return (
    <div style={styles.card}>
      <div style={styles.calendarHeader}>
        <h4>Hearings calendar</h4>
        <h4>{monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}</h4>
        <div>
          <button onClick={() => changeMonth(-1)} style={styles.calendarBtn}>←</button>
          <button onClick={() => changeMonth(1)} style={styles.calendarBtn}>→</button>
        </div>
      </div>
      
      <div style={styles.calendarGrid}>
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} style={styles.weekday}>{day}</div>
        ))}
      </div>
      
      <div style={styles.calendarGrid}>
        {getDaysInMonth(currentMonth).map((day, i) => (
          <div 
            key={i} 
            style={{
              ...styles.day,
              opacity: day ? 1 : 0,
              cursor: day ? 'pointer' : 'default'
            }}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}