import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText } from 'lucide-react';
import {styles} from '../../styles/dashboardstyles';

export default function PendingTasks({ tasks }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/tasks'); // Navigate to the tasks page
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical': return '#ef4444';
      case 'High': return '#f97316';
      case 'Medium': return '#facc15';
      case 'Low': return '#22c55e';
      default: return '#94a3b8';
    }
  };

  return (
    <div 
      style={{ ...styles.card, cursor: 'pointer' }} // Make card look clickable
      onClick={handleClick}
    >
      <div style={styles.sectionTitle}>
        <FileText size={18} color="#facc15" />
        <span>Pending Tasks</span>
      </div>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Task</th>
            <th style={styles.th}>Assigned To</th>
            <th style={styles.th}>Deadline</th>
            <th style={styles.th}>Priority</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task, i) => (
            <tr key={i}>
              <td style={styles.td}>{task.task}</td>
              <td style={styles.td}>{task.assignedTo}</td>
              <td style={styles.td}>{task.deadline}</td>
              <td style={styles.td}>
                <span style={{
                  ...styles.priorityBadge,
                  background: getPriorityColor(task.priority)
                }}>
                  {task.priority}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
