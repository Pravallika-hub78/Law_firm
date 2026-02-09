import React from 'react';
import '../../styles/Taskform/taskform.css';

export default function FormInput({ label, type = 'text', placeholder, value, onChange }) {
  return (
    <div className="form-field">
      <label className="form-label">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="form-input"
      />
    </div>
  );
}