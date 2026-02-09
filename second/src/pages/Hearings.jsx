import React, { useState } from 'react';
import Sidebar from '../components/Hearings/Sidebar';
import Topbar from '../components/Hearings/Topbar';
import Calendar from '../components/Hearings/Calendar';
import HearingList from '../components/Hearings/HearingList';
import Hearingmodal from '../components/Hearings/Hearingmodal';
import CalendarFilters from "../components/Hearings/CalendarFilters";

import styles from '../styles/Hearings/Hearingspage.module.css';
import '../styles/Case/Global.css';

export default function HearingsPage() {
  const [hearings, setHearings] = useState({});
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [formData, setFormData] = useState({
    case: '',
    court: '',
    time: '',
    date: ''
  });

  const handleDateClick = (date) => {
  // Only open details when user clicks a date
  setSelectedDate(date);
};


  const handleNewHearing = () => {
    setEditIndex(null);
    setFormData({ case: '', court: '', time: '', date: '' });
    setShowModal(true);
  };

  const handleEditHearing = (date, index) => {
    const hearing = hearings[date][index];
    setFormData({
      case: hearing.case,
      court: hearing.court,
      time: hearing.time,
      date: date
    });
    setEditIndex(index);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setFormData({ case: '', court: '', time: '', date: '' });
    setEditIndex(null);
  };

  const handleSaveHearing = () => {
  const date = formData.date;
  if (!date) return;

  const newHearings = { ...hearings };
  if (!newHearings[date]) newHearings[date] = [];

  const hearingData = {
    case: formData.case,
    court: formData.court,
    time: formData.time
  };

  if (editIndex !== null) {
    newHearings[date][editIndex] = hearingData;
  } else {
    newHearings[date].push(hearingData);
  }

  setHearings(newHearings);

  // ✅ DO NOT AUTO-OPEN LIST
  // setSelectedDate(date);

  handleCloseModal();
};

  const handleMonthChange = (step) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + step);
    setCurrentDate(newDate);
  };
  const notifications = [
    'New case assignment: Williams Estate',
    'Payment received: Johnson Corp ($15,000)',
    'Hearing rescheduled: Anderson vs Tech',
    'Document ready for review'
  ];

  return (
    <div className={styles.container}>
      <Sidebar activePage="hearings" />
      
      <div className={styles.main}>
        <Topbar notifications={notifications} />
        
        <main className={styles.content}>
          <div className="cases-header">
         <h1 className="cases-title">Calendar-View</h1>

         <button className="new-case-btn"onClick={() => handleNewHearing(true)}>
           + New Hearing
         </button>
         </div>
          <CalendarFilters
    today={() => setCurrentDate(new Date())}
    changeMonth={handleMonthChange}
  />
          <div className={styles.calendarLayout}>
  <div className={styles.calendarColumn}>
    <Calendar
      currentDate={currentDate}
      hearings={hearings}
      onDateClick={handleDateClick}
      onMonthChange={handleMonthChange}
    />
  </div>

  <div className={styles.detailsColumn}>
    {selectedDate && hearings[selectedDate]?.length > 0 && (
      <HearingList
        date={selectedDate}
        hearings={hearings[selectedDate]}
        onEdit={handleEditHearing}
      />
    )}
  </div>
</div>
      
        </main>
      </div>

      <Hearingmodal 
        isOpen={showModal}
        isEdit={editIndex !== null}
        formData={formData}
        onFormChange={setFormData}
        onSave={handleSaveHearing}
        onClose={handleCloseModal}
      />
    </div>
  );
}