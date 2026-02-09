import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { styles } from '../../styles/dashboardstyles';

export default function TodaysHearings({ hearings }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/hearings'); // Navigate to hearings page
  };

  return (
    <div 
      style={{ ...styles.card, cursor: 'pointer' }} // make card visually clickable
      onClick={handleClick}
    >
      <div style={styles.sectionTitle}>
        <Calendar size={18} color="#facc15" />
        <span>Today's Hearings</span>
      </div>

      <div style={styles.hearingsList}>
        {hearings.map((hearing, i) => (
          <div key={i} style={styles.hearingItem}>
            <div style={styles.hearingTime}>{hearing.time}</div>
            <div style={styles.hearingDetails}>
              <div style={styles.hearingCase}>{hearing.case}</div>
              <div style={styles.hearingMeta}>
                {hearing.courtroom} • {hearing.judge}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
