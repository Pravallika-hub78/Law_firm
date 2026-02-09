import React from 'react';
import { modalStyles } from '../../styles/Admin/Modal';

export default function UserModal({ 
  isOpen, 
  onClose, 
  onSave, 
  formData, 
  onChange, 
  isEditing 
}) {
  if (!isOpen) return null;

  return (
    <div style={modalStyles.modal} onClick={onClose}>
      <div style={modalStyles.modalContent} onClick={(e) => e.stopPropagation()}>
        <h3 style={modalStyles.modalTitle}>
          {isEditing ? 'Edit User' : 'Add User'}
        </h3>
        
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={onChange}
          placeholder="Full Name"
          style={modalStyles.input}
        />
        
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={onChange}
          placeholder="Email"
          style={modalStyles.input}
        />

        <select
          name="role"
          value={formData.role}
          onChange={onChange}
          style={modalStyles.select}
        >
          <option>Super Admin</option>
          <option>Partner</option>
          <option>Associate</option>
          <option>Intern</option>
          <option>Admin / Clerk</option>
          <option>Finance</option>
        </select>

        <select
          name="status"
          value={formData.status}
          onChange={onChange}
          style={modalStyles.select}
        >
          <option value="Active">Active</option>
          <option value="Disabled">Disabled</option>
        </select>

        <div style={modalStyles.modalActions}>
          <button style={modalStyles.btn} onClick={onClose}>
            Cancel
          </button>
          <button style={{...modalStyles.btn, ...modalStyles.btnPrimary}} onClick={onSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}