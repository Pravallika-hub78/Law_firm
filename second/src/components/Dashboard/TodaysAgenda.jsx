import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckSquare } from 'lucide-react';
import { styles } from '../../styles/dashboardstyles';

export default function TodaysAgenda({ agenda }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/tasks'); // Navigate to tasks page
  };

  return (
    <div style={styles.card} onClick={handleClick}>
      <div style={styles.sectionTitle}>
        <CheckSquare size={18} color="#facc15" />
        <span>Today's Agenda</span>
      </div>
      <div style={styles.agendaList}>
        {agenda.map((item, i) => (
          <div key={i} style={styles.agendaItem}>
            <span style={styles.agendaTime}>{item.time}</span>
            <span style={styles.agendaTask}>{item.task}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
