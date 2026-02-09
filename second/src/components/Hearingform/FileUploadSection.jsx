import React from 'react';
import { Upload, FileText, X } from 'lucide-react';
import '../../styles/HearingForm/HearingForm.css';


export default function FileUploadSection({ fileName, error, onUpload, onRemove }) {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onUpload(file, file.name);
    }
  };

  return (
    <div className="form-group">
      <label className="form-label">
        <Upload size={16} />
        Upload Order / Document
      </label>
      <div className="file-upload-area">
        {!fileName ? (
          <label className="file-upload-label">
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="file-input"
            />
            <div className="file-upload-content">
              <Upload size={32} className="upload-icon" />
              <span className="upload-text">
                Click to upload or drag and drop
              </span>
              <span className="upload-hint">
                PDF, JPG, PNG (max 10MB)
              </span>
            </div>
          </label>
        ) : (
          <div className="file-uploaded">
            <FileText size={20} />
            <span className="file-name">{fileName}</span>
            <button
              type="button"
              onClick={onRemove}
              className="file-remove-btn"
            >
              <X size={16} />
            </button>
          </div>
        )}
      </div>
      {error && <span className="error-message">{error}</span>}
    </div>
  );
}