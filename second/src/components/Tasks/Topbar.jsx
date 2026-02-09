import React from 'react';
import { topbarStyles } from '../../styles/Tasks/topbarStyles';

export default function Topbar({ title, onNewTask }) {
  return (
    <header style={topbarStyles.topbar}>
      <h3 style={topbarStyles.topbarTitle}>{title}</h3>
      <button style={topbarStyles.newTaskBtn} onClick={onNewTask}>
        + New Task
      </button>
    </header>
  );
}