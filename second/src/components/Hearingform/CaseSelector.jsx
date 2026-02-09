import React from 'react';
import { FileText } from 'lucide-react';
import '../../styles/HearingForm/HearingForm.css';

export default function CaseSelector({ value, cases, error, onChange, disabled }) {
  return (
    <div className="form-group">
      <label className="form-label required">
        <FileText size={16} />
        Select Case
      </label>
      <select
        name="caseId"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`form-select ${error ? 'error' : ''}`}
        disabled={disabled}
      >
        <option value="">-- Select a case --</option>
        {cases.map(caseItem => (
          <option key={caseItem.id} value={caseItem.id}>
            {caseItem.id} - {caseItem.name}
          </option>
        ))}
      </select>
      {error && <span className="error-message">{error}</span>}
    </div>
  );
}