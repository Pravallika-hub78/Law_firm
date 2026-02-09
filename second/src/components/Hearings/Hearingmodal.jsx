import React from 'react';
import styles from '../../styles/Hearings/Hearingmodal.module.css';

export default function HearingModal({ 
  isOpen, 
  isEdit, 
  formData, 
  onFormChange, 
  onSave, 
  onClose 
}) {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3 className={styles.title}>
          {isEdit ? 'Edit Hearing' : 'New Hearing'}
        </h3>

        <form onSubmit={handleSubmit}>

          {/* Case Name */}
          <select
            className={styles.input}
            value={formData.case}
            onChange={(e) => onFormChange({ ...formData, case: e.target.value })}
            required
          >
            <option value="">Select Case</option>
            <option value="State vs Rakesh Kumar">State vs Rakesh Kumar</option>
            <option value="ABC vs XYZ">ABC vs XYZ</option>
          </select>

          {/* Hearing Date */}
          <input
            className={styles.input}
            type="date"
            value={formData.date}
            onChange={(e) => onFormChange({ ...formData, date: e.target.value })}
            required
          />

          {/* Time */}
          <input
            className={styles.input}
            type="time"
            value={formData.time}
            onChange={(e) => onFormChange({ ...formData, time: e.target.value })}
            required
          />

          {/* Court Name */}
          <select
            className={styles.input}
            value={formData.court}
            onChange={(e) => onFormChange({ ...formData, court: e.target.value })}
            required
          >
            <option value="">Select Court</option>
            <option value="High Court Hyderabad">High Court Hyderabad</option>
            <option value="District Court">District Court</option>
          </select>

          {/* Stage */}
          <select
            className={styles.input}
            value={formData.stage}
            onChange={(e) => onFormChange({ ...formData, stage: e.target.value })}
            required
          >
            <option value="">Select Stage</option>
            <option value="Mention">Mention</option>
            <option value="Arguments">Arguments</option>
            <option value="Evidence">Evidence</option>
            <option value="Cross Examination">Cross Examination</option>
            <option value="Judgment">Judgment</option>
          </select>

          {/* Outcome */}
          <input
            className={styles.input}
            placeholder="Outcome"
            value={formData.outcome}
            onChange={(e) => onFormChange({ ...formData, outcome: e.target.value })}
          />

          {/* Next Hearing Date */}
          <input
            className={styles.input}
            type="date"
            value={formData.nextDate}
            onChange={(e) => onFormChange({ ...formData, nextDate: e.target.value })}
          />

          {/* Upload Order */}
          <input
            className={styles.input}
            type="file"
            onChange={(e) =>
              onFormChange({ ...formData, orderFile: e.target.files[0] })
            }
          />

          <div className={styles.actions}>
            <button type="submit" className={styles.saveBtn}>
              Save
            </button>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
