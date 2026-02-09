 import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import '../../styles/HearingForm/HearingForm.css';


export default function DateTimeInputs({ hearingDate, hearingTime, errors, onChange }) {
  return (
    <div className="form-row">
      {/* Hearing Date */}
      <div className="form-group">
        <label className="form-label required">
          <Calendar size={16} />
          Hearing Date
        </label>
        <input
          type="date"
          name="hearingDate"
          value={hearingDate}
          onChange={(e) => onChange('hearingDate', e.target.value)}
          className={`form-input ${errors.hearingDate ? 'error' : ''}`}
          min={new Date().toISOString().split('T')[0]}
        />
        {errors.hearingDate && (
          <span className="error-message">{errors.hearingDate}</span>
        )}
      </div>

      {/* Hearing Time */}
      <div className="form-group">
        <label className="form-label required">
          <Clock size={16} />
          Hearing Time
        </label>
        <input
          type="time"
          name="hearingTime"
          value={hearingTime}
          onChange={(e) => onChange('hearingTime', e.target.value)}
          className={`form-input ${errors.hearingTime ? 'error' : ''}`}
        />
        {errors.hearingTime && (
          <span className="error-message">{errors.hearingTime}</span>
        )}
      </div>
    </div>
  );
}   