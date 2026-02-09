import React from 'react';
import { taskStyles } from '../../styles/Tasks/taskStyles';

export default function TaskDetails({ task }) {
  if (!task) {
    return (
      <div style={taskStyles.card}>
        <h3 style={taskStyles.cardTitle}>Task Details</h3>
        <p style={taskStyles.emptyState}>Select a task to view details</p>
      </div>
    );
  }

  return (
    <div style={taskStyles.card}>
      <h3 style={taskStyles.cardTitle}>Task Details</h3>
      <div style={taskStyles.taskDetails}>
        <h4 style={taskStyles.detailTitle}>{task.title}</h4>
        <p style={taskStyles.detailText}>
          <strong>Assigned to:</strong> {task.user}
        </p>
        <p style={taskStyles.detailText}>
          <strong>Due Date:</strong> {task.date}
        </p>
        <div style={taskStyles.detailRow}>
          <strong>Priority:</strong>
          <span
            style={{
              ...taskStyles.badge,
              marginLeft: '8px',
              ...(task.priority === 'high'
                ? taskStyles.badgeHigh
                : task.priority === 'medium'
                ? taskStyles.badgeMedium
                : taskStyles.badgeLow),
            }}
          >
            {task.priority}
          </span>
        </div>
        <div style={taskStyles.detailRow}>
          <strong>Status:</strong>
          <span
            style={{
              ...taskStyles.badge,
              ...taskStyles.badgeOpen,
              marginLeft: '8px',
            }}
          >
            {task.status}
          </span>
        </div>
        <p style={{ ...taskStyles.detailText, marginTop: '16px' }}>{task.desc}</p>
      </div>
    </div>
  );
}