import React, { useState } from 'react';
import FormInput from './FormInput';
import FormSelect from './FormSelect';
import FormTextarea from './FormTextarea';
import '../../styles/Taskform/taskform.css';

export default function TaskForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    linkedCase: '',
    assignedTo: '',
    priority: '',
    dueDate: '',
    description: '',
    linkedHearing: '',
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const caseOptions = [
    { value: '', label: 'Select a case' },
    { value: 'case1', label: 'Case #2024-001 - Smith vs. Johnson' },
    { value: 'case2', label: 'Case #2024-002 - ABC Corp Merger' },
    { value: 'case3', label: 'Case #2024-003 - Estate Planning - Williams' },
    { value: 'case4', label: 'Case #2024-004 - Divorce - Brown Family' },
  ];

  const assigneeOptions = [
    { value: '', label: 'Select assignee' },
    { value: 'john', label: 'John Doe (Partner)' },
    { value: 'jane', label: 'Jane Smith (Associate)' },
    { value: 'mike', label: 'Mike Johnson (Associate)' },
    { value: 'sarah', label: 'Sarah Williams (Intern)' },
    { value: 'robert', label: 'Robert Davis (Paralegal)' },
  ];

  const priorityOptions = [
    { value: '', label: 'Select priority' },
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' },
  ];

  const hearingOptions = [
    { value: '', label: 'No hearing linked' },
    { value: 'hearing1', label: 'Hearing - Jan 15, 2026 - District Court' },
    { value: 'hearing2', label: 'Hearing - Jan 22, 2026 - High Court' },
    { value: 'hearing3', label: 'Hearing - Feb 5, 2026 - Supreme Court' },
    { value: 'hearing4', label: 'Hearing - Feb 12, 2026 - Family Court' },
  ];

  return (
    <form onSubmit={handleSubmit}>
      <div className="task-form-card">
        <h4 className="task-form-title">Task Information</h4>
        
        <div className="task-form-fields">
          <FormInput
            label="Task Title"
            placeholder="Enter task title"
            value={formData.title}
            onChange={(value) => handleChange('title', value)}
          />

          <FormSelect
            label="Linked Case"
            options={caseOptions}
            value={formData.linkedCase}
            onChange={(value) => handleChange('linkedCase', value)}
          />

          <FormSelect
            label="Assigned To"
            options={assigneeOptions}
            value={formData.assignedTo}
            onChange={(value) => handleChange('assignedTo', value)}
          />

          <FormSelect
            label="Priority"
            options={priorityOptions}
            value={formData.priority}
            onChange={(value) => handleChange('priority', value)}
          />

          <FormInput
            label="Due Date"
            type="date"
            value={formData.dueDate}
            onChange={(value) => handleChange('dueDate', value)}
          />

          <FormTextarea
            label="Description"
            placeholder="Enter task description..."
            value={formData.description}
            onChange={(value) => handleChange('description', value)}
          />

          <FormSelect
            label="Linked Hearing"
            optional
            options={hearingOptions}
            value={formData.linkedHearing}
            onChange={(value) => handleChange('linkedHearing', value)}
          />
        </div>
      </div>

      <div className="task-form-actions">
        <button type="button" onClick={onCancel} className="btn btn-secondary">
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          Create Task
        </button>
      </div>
    </form>
  );
}