import React, { useState } from 'react';
import { Upload, X } from 'lucide-react';
import { formStyles } from '../../styles/formStyles';

export default function DocumentUploadSection({ uploadedFiles, setUploadedFiles }) {
  const [dragActive, setDragActive] = useState(false);

  // File upload handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files) => {
    const fileArray = Array.from(files).map(file => ({
      name: file.name,
      size: (file.size / 1024).toFixed(2) + ' KB',
      type: file.type
    }));
    setUploadedFiles(prev => [...prev, ...fileArray]);
  };

  const removeFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div style={formStyles.section}>
      <h2 style={formStyles.sectionTitle}>Initial Documents (Optional)</h2>
      
      <div
        style={{
          ...formStyles.dropZone,
          ...(dragActive ? formStyles.dropZoneActive : {})
        }}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <Upload size={48} color="#94a3b8" />
        <p style={formStyles.dropZoneText}>
          Drag & drop files here, or click to select files
        </p>
        <input
          type="file"
          multiple
          onChange={handleFileInput}
          style={formStyles.fileInput}
          id="fileInput"
        />
        <label htmlFor="fileInput" style={formStyles.uploadButton}>
          Choose Files
        </label>
      </div>

      {uploadedFiles.length > 0 && (
        <div style={formStyles.fileList}>
          <h3 style={formStyles.fileListTitle}>Uploaded Files:</h3>
          {uploadedFiles.map((file, index) => (
            <div key={index} style={formStyles.fileItem}>
              <div style={formStyles.fileInfo}>
                <span style={formStyles.fileName}>{file.name}</span>
                <span style={formStyles.fileSize}>{file.size}</span>
              </div>
              <button
                type="button"
                onClick={() => removeFile(index)}
                style={formStyles.fileRemoveButton}
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}