import React from 'react';
import { formStyles } from '../../styles/formStyles';
import { sampleData } from '../../data/sampleData';

export default function TeamAssignmentSection({ formData, handleInputChange, handleMultiSelect }) {
  return (
    <div style={formStyles.section}>
      <h2 style={formStyles.sectionTitle}>Team Assignment</h2>
      <div style={formStyles.formGrid}>
        
        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Assigned Partner *</label>
          <select
            name="assignedPartner"
            value={formData.assignedPartner}
            onChange={handleInputChange}
            style={formStyles.select}
            required
          >
            <option value="">Select partner</option>
            {sampleData.partners.map((partner, i) => (
              <option key={i} value={partner}>{partner}</option>
            ))}
          </select>
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Assigned Associate(s) *</label>
          <div style={formStyles.multiSelect}>
            {sampleData.associates.map((associate, i) => (
              <label key={i} style={formStyles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={formData.assignedAssociates.includes(associate)}
                  onChange={() => handleMultiSelect('assignedAssociates', associate)}
                  style={formStyles.checkbox}
                />
                <span>{associate}</span>
              </label>
            ))}
          </div>
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Assigned Intern(s) (Optional)</label>
          <div style={formStyles.multiSelect}>
            {sampleData.interns.map((intern, i) => (
              <label key={i} style={formStyles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={formData.assignedInterns.includes(intern)}
                  onChange={() => handleMultiSelect('assignedInterns', intern)}
                  style={formStyles.checkbox}
                />
                <span>{intern}</span>
              </label>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}