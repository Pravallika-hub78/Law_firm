import React from 'react';
import { 
  modalOverlayStyle, 
  modalBoxStyle, 
  inputStyle, 
  modalActionsStyle, 
  saveBtnStyle, 
  cancelBtnStyle 
} from '../../styles/Clients/ModalStyles';

export default function ClientModal({ isOpen, formData, onClose, onSave, onChange }) {
  if (!isOpen) return null;

  const handleOverlayClick = () => {
    onClose();
  };

  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div style={modalOverlayStyle} onClick={handleOverlayClick}>
      <div style={modalBoxStyle} onClick={handleModalClick}>
        <h3>New Client</h3>
        <br />
        
        <input
          type="text"
          placeholder="Client Name"
          value={formData.name}
          onChange={(e) => onChange('name', e.target.value)}
          style={inputStyle}
        />
        
        <select
          value={formData.type}
          onChange={(e) => onChange('type', e.target.value)}
          style={inputStyle}
        >
          <option>Individual</option>
          <option>Corporate</option>
        </select>
        
        <input
          type="text"
          placeholder="Phone"
          value={formData.phone}
          onChange={(e) => onChange('phone', e.target.value)}
          style={inputStyle}
        />
        
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => onChange('email', e.target.value)}
          style={inputStyle}
        />
        
        <div style={modalActionsStyle}>
          <button onClick={onSave} style={saveBtnStyle}>
            Save
          </button>
          <button onClick={onClose} style={cancelBtnStyle}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}