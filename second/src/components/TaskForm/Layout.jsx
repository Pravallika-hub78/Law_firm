import React from 'react';
import Sidebar from './Sidebar';
import '../../styles/Taskform/taskform.css';

export default function Layout({ children }) {
  return (
    <div className="layout">
      <Sidebar />
      <div className="layout-main">
        {children}
      </div>
    </div>
  );
}