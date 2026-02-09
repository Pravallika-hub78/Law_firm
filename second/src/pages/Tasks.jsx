import React, { useState } from 'react';
import Sidebar from '../components/Dashboard/Sidebar';
import Topbar from '../components/Tasks/Topbar';
import TaskFilters from '../components/Tasks/TaskFilters';
import TaskList from '../components/Tasks/TaskList';
import TaskDetails from '../components/Tasks/TaskDetails';
import TaskModal from '../components/Tasks/TaskModal';
import { globalStyles } from '../styles/Tasks/globalStyles';

export default function TasksPage() {
  const [tasks, setTasks] = useState([
    {
      title: "Prepare Bail Application",
      case: "",
      assignedTo: "Adv. Rahul Verma",
      dueDate: "2026-01-10",
      priority: "high",
      status: "open",
      desc: "Draft bail application."
    },
  ]);

  const [selectedTask, setSelectedTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    case: '',
    assignedTo: '',
    dueDate: '',
    priority: 'high',
    desc: ''
  });
  
  const [filters, setFilters] = useState({
    priority: '',
    status: '',
    assignedTo: ''
  });

  const openNewTask = () => {
    setEditIndex(null);
    setFormData({
      title: '',
      user: '',
      date: '',
      priority: 'high',
      status: '',
      desc: '',

    });
    setIsModalOpen(true);
  };

  const editTask = (e, index) => {
    e.stopPropagation();
    setEditIndex(index);
    setFormData({ ...tasks[index] });
    setIsModalOpen(true);
  };

  const saveTask = () => {
    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex] = { ...formData, status: tasks[editIndex].status };
      setTasks(updatedTasks);
    } else {
      setTasks([...tasks, { ...formData, status: 'open' }]);
    }
    setIsModalOpen(false);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleApplyFilters = () => {
    // Filter logic can be implemented here
    console.log('Applying filters:', filters);
  };

  const handleResetFilters = () => {
    setFilters({
      priority: '',
      status: '',
      assignedTo: ''
    });
  };

  return (
    <div style={globalStyles.container}>
      <Sidebar activePage="tasks" />

      <div style={globalStyles.main}>
        <Topbar title="Task Management" onNewTask={openNewTask} />

        <main style={globalStyles.content}>
          <TaskFilters
            filters={filters}
            setFilters={setFilters}
            onApply={handleApplyFilters}
            onReset={handleResetFilters}
          />

          <div style={globalStyles.taskGrid}>
            <TaskList
              tasks={tasks}
              onSelectTask={setSelectedTask}
              onEditTask={editTask}
            />

            <TaskDetails task={selectedTask} />
          </div>
        </main>
      </div>

      <TaskModal
        isOpen={isModalOpen}
        editIndex={editIndex}
        formData={formData}
        onInputChange={handleInputChange}
        onSave={saveTask}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}