import React from 'react';
import '../../styles/HearingForm/HearingForm.css';


export default function OutcomeInput({ value, onChange }) {
  return (
    <div className="form-group">
      <label className="form-label">
        Outcome / Notes
      </label>
      <textarea
        name="outcome"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="form-textarea"
        rows="4"
        placeholder="Enter hearing outcome or notes (optional)"
      />
      <span className="field-hint">
        Optional at creation. Can be updated after the hearing.
      </span>
    </div>
  );
}