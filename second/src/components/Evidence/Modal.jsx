import React from 'react';
import styles from '../../styles/Evidence/Modal.module.css';

const Modal = ({ isOpen, onClose, formData, setFormData, onSave }) => {
  if (!isOpen) return null;

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className={styles.modal} onClick={onClose}>
      <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
        <h3>New Evidence</h3>
        <input
          placeholder="Case Name"
          value={formData.case}
          onChange={(e) => handleInputChange('case', e.target.value)}
        />
        <select
          value={formData.type}
          onChange={(e) => handleInputChange('type', e.target.value)}
        >
          <option>Photo</option>
          <option>Document</option>
          <option>Video</option>
        </select>
        <input
          placeholder="Submitted By"
          value={formData.by}
          onChange={(e) => handleInputChange('by', e.target.value)}
        />
        <input
          placeholder="Description"
          value={formData.desc}
          onChange={(e) => handleInputChange('desc', e.target.value)}
        />
        <div className={styles.modalActions}>
          <button className={styles.saveBtn} onClick={onSave}>
            Save
          </button>
          <button className={styles.cancelBtn} onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;