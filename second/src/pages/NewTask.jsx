import React from 'react';
import Layout from '../components/TaskForm/Layout';
import TaskForm from '../components/TaskForm/TaskForms';
import Topbar from '../components/TaskForm/Topbar';
import '../styles/Taskform/taskform.css';

export default function AddNewTask() {
  const handleCancel = () => {
    window.history.back();
  };

  const handleSubmit = (taskData) => {
    console.log('Task submitted:', taskData);
    // Handle task creation logic here
  };
  const notifications = [
    'New case assignment: Williams Estate',
    'Payment received: Johnson Corp ($15,000)',
    'Hearing rescheduled: Anderson vs Tech',
    'Document ready for review'
  ];

  return (
    <Layout>
      <Topbar notifications={notifications} />
      <main className="page-content">
        <h3>Add New Task</h3>
        <br />
        <TaskForm onSubmit={handleSubmit} onCancel={handleCancel} />
      </main>
    </Layout>
  );
}