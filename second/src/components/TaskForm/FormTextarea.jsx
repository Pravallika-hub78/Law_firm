import React from 'react';
import '../../styles/Taskform/taskform.css';

export default function FormTextarea({ label, placeholder, value, onChange }) {
  return (
    <div className="form-field">
      <label className="form-label">
        {label}
      </label>
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="form-textarea"
      />
    </div>
  );
}