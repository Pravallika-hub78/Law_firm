import React, { useState } from 'react';
import Modal from '../common/Modal';
import '../../styles/Case/Button.css';

const CaseForm = ({ show, onClose, formData, onChange, onSave, isEditing }) => {
  return (
    <Modal show={show} onClose={onClose} title={isEditing ? 'Edit Case' : 'Create Case'}>
      <input
        name="caseTitle"
        placeholder="Case Title"
        value={formData.caseTitle}
        onChange={onChange}
      />
      <input
        name="caseNo"
        placeholder="Case Number"
        value={formData.caseNo}
        onChange={onChange}
      />
      <input
        name="client"
        placeholder="Client Name"
        value={formData.client}
        onChange={onChange}
      />
      <input
        name="court"
        placeholder="Court"
        value={formData.court}
        onChange={onChange}
      />
      <input
        name="nextHearingDate"
        placeholder="Next Hearing Date"
        value={formData.nextHearingDate}
        onChange={onChange}
      />
      <input
        name="lawyer"
        placeholder="Lawyer"
        value={formData.lawyer}
        onChange={onChange}
      />
      <div className="modal-actions">
        <button className="btn" onClick={onClose}>
          Cancel
        </button>
        <button className="btn primary" onClick={onSave}>
          Save
        </button>
      </div>
    </Modal>
  );
};

export default CaseForm;