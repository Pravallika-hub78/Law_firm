import React from 'react';
import { formStyles } from '../../styles/formStyles';

export default function CaseSummarySection({ formData, handleInputChange }) {
  return (
    <div style={formStyles.section}>
      <h2 style={formStyles.sectionTitle}>Case Summary</h2>
      <div style={formStyles.formGroup}>
        <label style={formStyles.label}>Summary/Description *</label>
        <textarea
          name="summary"
          value={formData.summary}
          onChange={handleInputChange}
          style={formStyles.textarea}
          placeholder="Enter case summary and description..."
          rows="6"
          required
        />
      </div>
    </div>
  );
}