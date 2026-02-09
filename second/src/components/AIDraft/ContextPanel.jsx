import React from 'react';
import { styles } from '../../styles/AIDraft/AiDrafting';

const ContextPanel = ({
  cases,
  selectedCase,
  setSelectedCase,
  draftTypes,
  draftType,
  setDraftType,
  factsSummary,
  setFactsSummary,
  issues,
  setIssues,
  reliefSought,
  setReliefSought,
}) => {
  return (
    <div style={styles.leftPanel}>
      <div style={styles.panelHeader}>
        <h2 style={styles.panelTitle}>Draft Context</h2>
      </div>
      
      <div style={styles.formGroup}>
        <label style={styles.label}>
          Select Case <span style={styles.required}>*</span>
        </label>
        <select
          value={selectedCase}
          onChange={(e) => setSelectedCase(e.target.value)}
          style={styles.select}
        >
          <option value="">-- Select Case --</option>
          {cases.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>
          Draft Type <span style={styles.required}>*</span>
        </label>
        <select
          value={draftType}
          onChange={(e) => setDraftType(e.target.value)}
          style={styles.select}
        >
          <option value="">-- Select Type --</option>
          {draftTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Facts Summary</label>
        <textarea
          value={factsSummary}
          onChange={(e) => setFactsSummary(e.target.value)}
          style={styles.textarea}
          rows="4"
          placeholder="Summarize the key facts of the case..."
        />
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Issues</label>
        <textarea
          value={issues}
          onChange={(e) => setIssues(e.target.value)}
          style={styles.textarea}
          rows="3"
          placeholder="List the legal issues to be addressed..."
        />
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Relief Sought</label>
        <textarea
          value={reliefSought}
          onChange={(e) => setReliefSought(e.target.value)}
          style={styles.textarea}
          rows="3"
          placeholder="Describe the relief being sought..."
        />
      </div>
    </div>
  );
};

export default ContextPanel;