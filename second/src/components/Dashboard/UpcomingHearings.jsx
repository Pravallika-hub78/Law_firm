import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { styles } from '../../styles/dashboardstyles';

export default function UpcomingHearings({ hearings }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/hearings'); // Route to the hearings page
  };

  return (
    <div 
      style={{ ...styles.card, cursor: 'pointer' }} // optional: make it look clickable
      onClick={handleClick}
    >
      <div style={styles.sectionTitle}>
        <Calendar size={18} color="#facc15" />
        <span>Upcoming Hearings</span>
      </div>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Date</th>
            <th style={styles.th}>Case</th>
            <th style={styles.th}>Court</th>
            <th style={styles.th}>Time</th>
          </tr>
        </thead>
        <tbody>
          {hearings.map((hearing, i) => (
            <tr key={i}>
              <td style={styles.td}>{hearing.date}</td>
              <td style={styles.td}>{hearing.case}</td>
              <td style={styles.td}>{hearing.court}</td>
              <td style={styles.td}>{hearing.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
