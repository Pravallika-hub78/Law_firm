import React from 'react';
import { formStyles } from '../../styles/formStyles';
import { sampleData } from '../../data/sampleData';

export default function CaseInformationSection({ formData, handleInputChange }) {
  return (
    <div style={formStyles.section}>
      <h2 style={formStyles.sectionTitle}>Case Information</h2>
      <div style={formStyles.formGrid}>
        
        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Case Title *</label>
          <input
            type="text"
            name="caseTitle"
            value={formData.caseTitle}
            onChange={handleInputChange}
            style={formStyles.input}
            placeholder="Enter case title"
            required
          />
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Court *</label>
          <select
            name="court"
            value={formData.court}
            onChange={handleInputChange}
            style={formStyles.select}
            required
          >
            <option value="">Select court</option>
            {sampleData.courts.map((court, i) => (
              <option key={i} value={court}>{court}</option>
            ))}
          </select>
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Case Type *</label>
          <select
            name="caseType"
            value={formData.caseType}
            onChange={handleInputChange}
            style={formStyles.select}
            required
          >
            <option value="">Select case type</option>
            {sampleData.caseTypes.map((type, i) => (
              <option key={i} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Practice Area *</label>
          <select
            name="practiceArea"
            value={formData.practiceArea}
            onChange={handleInputChange}
            style={formStyles.select}
            required
          >
            <option value="">Select practice area</option>
            {sampleData.practiceAreas.map((area, i) => (
              <option key={i} value={area}>{area}</option>
            ))}
          </select>
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Case Number (Optional)</label>
          <input
            type="text"
            name="caseNumber"
            value={formData.caseNumber}
            onChange={handleInputChange}
            style={formStyles.input}
            placeholder="Enter case number"
          />
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Filing Date *</label>
          <input
            type="date"
            name="filingDate"
            value={formData.filingDate}
            onChange={handleInputChange}
            style={formStyles.input}
            required
          />
        </div>

      </div>
    </div>
  );
}