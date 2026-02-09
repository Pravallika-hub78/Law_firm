import React from 'react';
import { X } from 'lucide-react';
import { modalStyles } from '../../styles/Tasks/modalStyles';

export default function TaskModal({ isOpen, editIndex, formData, onInputChange, onSave, onClose }) {
  if (!isOpen) return null;

  return (
    <div style={modalStyles.modalOverlay} onClick={onClose}>
      <div style={modalStyles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div style={modalStyles.modalHeader}>
          <h3 style={modalStyles.modalTitle}>
            {editIndex !== null ? 'Edit Task' : 'New Task'}
          </h3>
          <button
            style={modalStyles.closeBtn}
            onClick={onClose}
            onMouseEnter={(e) => (e.target.style.background = '#1e293b')}
            onMouseLeave={(e) => (e.target.style.background = 'transparent')}
          >
            <X size={20} />
          </button>
        </div>

        <input
          style={modalStyles.input}
          name="title"
          placeholder="Task Title"
          value={formData.title}
          onChange={onInputChange}
        />
        <select
          style={modalStyles.input}
          name="linkedCase"
          value={formData.linkedCase}
          onChange={onInputChange}
        >
          <option value="high">Linked Case</option>
          <option value="medium">Case #2024-001 - Smith vs. Johnson</option>
          <option value="low">Case #2024-002 - ABC Corp Merger</option>
        </select>
        <select
          style={modalStyles.input}
          name="assignedTo"
          value={formData.priority}
          onChange={onInputChange}
        >
          <option value="assignedTo">Assigned To</option>
          <option value="medium"></option>
          <option value="low"></option>
        </select>
        
        <select
          style={modalStyles.input}
          name="priority"
          value={formData.priority}
          onChange={onInputChange}
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <input
          style={modalStyles.input}
          name="dueDate"
          type="date"
          value={formData.duedate}
          onChange={onInputChange}
          
        />
        <textarea
          style={{ ...modalStyles.input, minHeight: '100px', resize: 'vertical' }}
          name="desc"
          placeholder="Description"
          value={formData.desc}
          onChange={onInputChange}
        />

        <div style={modalStyles.modalActions}>
          <button
            style={modalStyles.saveBtn}
            onClick={onSave}
            onMouseEnter={(e) => (e.target.style.background = '#1d4ed8')}
            onMouseLeave={(e) => (e.target.style.background = '#2563eb')}
          >
            Save
          </button>
          <button
            style={modalStyles.cancelBtn}
            onClick={onClose}
            onMouseEnter={(e) => (e.target.style.background = '#2a3750')}
            onMouseLeave={(e) => (e.target.style.background = '#1e293b')}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}