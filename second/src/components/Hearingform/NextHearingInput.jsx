import React from 'react';
import { Calendar } from 'lucide-react';
import '../../styles/HearingForm/HearingForm.css';


export default function NextHearingInput({ value, hearingDate, error, onChange }) {
  return (
    <div className="form-group">
      <label className="form-label">
        <Calendar size={16} />
        Next Hearing Date
      </label>
      <input
        type="date"
        name="nextHearingDate"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`form-input ${error ? 'error' : ''}`}
        min={hearingDate || new Date().toISOString().split('T')[0]}
      />
      {error && <span className="error-message">{error}</span>}
      <span className="field-hint">
        If filled, next hearing will be auto-created
      </span>
    </div>
  );
}