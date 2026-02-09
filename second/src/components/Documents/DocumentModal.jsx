import React from 'react';

const DocumentModal = ({ 
  show, 
  editMode, 
  formData, 
  onInputChange, 
  onFileChange, 
  onSave, 
  onClose 
}) => {
  if (!show) return null;

  return (
    <div className="modal">
      <div className="modal-box">
        <h3 className="modal-title">
          {editMode ? 'Edit Document' : 'New Document'}
        </h3>
        <input 
          type="text"
          name="name"
          value={formData.name}
          onChange={onInputChange}
          placeholder="Document Name"
          className="modal-input"
        />
        <input 
          type="text"
          name="case"
          value={formData.case}
          onChange={onInputChange}
          placeholder="Case Name"
          className="modal-input"
        />
        <select 
          name="type"
          value={formData.type}
          onChange={onInputChange}
          className="modal-select"
        >
          <option>Order</option>
          <option>Petition</option>
          <option>Evidence</option>
        </select>
        <input 
          type="text"
          name="by"
          value={formData.by}
          onChange={onInputChange}
          placeholder="Uploaded By"
          className="modal-input"
        />
        <input 
          type="file"
          onChange={onFileChange}
          className="modal-file"
        />
        <div className="modal-actions">
          <button 
            onClick={onSave}
            className="btn btn-primary"
          >
            Save
          </button>
          <button 
            onClick={onClose}
            className="btn btn-secondary"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default DocumentModal;