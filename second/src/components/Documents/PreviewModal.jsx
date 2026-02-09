import React from 'react';

const PreviewModal = ({ show, content, onClose }) => {
  if (!show) return null;

  return (
    <div className="modal">
      <div className="modal-box preview-modal">
        <h3 className="modal-title">Document Preview</h3>
        <div className="preview-content">
          {content ? (
            content.endsWith('.pdf') ? (
              <iframe src={content} className="preview-frame" title="Document Preview" />
            ) : (
              <img src={content} alt="Preview" className="preview-image" />
            )
          ) : (
            <p className="preview-empty">No preview available</p>
          )}
        </div>
        <button 
          onClick={onClose}
          className="btn btn-primary w-full"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default PreviewModal;