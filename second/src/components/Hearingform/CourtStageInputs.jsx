import React from 'react';
import { Building2, FileText } from 'lucide-react';
import '../../styles/HearingForm/HearingForm.css';

export default function CourtStageInputs({ court, stage, courts, stages, errors, onChange }) {
  return (
    <div className="form-row">
      {/* Court Dropdown */}
      <div className="form-group">
        <label className="form-label required">
          <Building2 size={16} />
          Court
        </label>
        <select
          name="court"
          value={court}
          onChange={(e) => onChange('court', e.target.value)}
          className={`form-select ${errors.court ? 'error' : ''}`}
        >
          <option value="">-- Select court --</option>
          {courts.map(courtItem => (
            <option key={courtItem} value={courtItem}>
              {courtItem}
            </option>
          ))}
        </select>
        {errors.court && (
          <span className="error-message">{errors.court}</span>
        )}
      </div>

      {/* Stage Dropdown */}
      <div className="form-group">
        <label className="form-label required">
          <FileText size={16} />
          Stage
        </label>
        <select
          name="stage"
          value={stage}
          onChange={(e) => onChange('stage', e.target.value)}
          className={`form-select ${errors.stage ? 'error' : ''}`}
        >
          <option value="">-- Select stage --</option>
          {stages.map(stageItem => (
            <option key={stageItem} value={stageItem}>
              {stageItem}
            </option>
          ))}
        </select>
        {errors.stage && (
          <span className="error-message">{errors.stage}</span>
        )}
      </div>
    </div>
  );
}