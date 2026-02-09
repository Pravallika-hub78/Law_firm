import React from 'react';
import '../../styles/Taskform/taskform.css';

export default function FormSelect({ label, options, value, onChange, optional = false }) {
  return (
    <div className="form-field">
      <label className="form-label">
        {label}
        {optional && <span className="form-label-optional">(optional)</span>}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="form-select"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}