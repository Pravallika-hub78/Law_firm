export const formStyles = {
  formGroup: {
    marginBottom: '14px'
  },
  label: {
    fontSize: '13px',
    color: '#94a3b8',
    display: 'block',
    marginBottom: '6px'
  },
  input: {
    width: '100%',
    padding: '10px',
    background: '#020617',
    border: '1px solid #1e293b',
    borderRadius: '8px',
    color: '#e5e7eb',
    fontSize: '14px'
  },
  inputDisabled: {
    opacity: 0.6,
    cursor: 'not-allowed'
  },
  btnGroup: {
    display: 'flex',
    gap: '12px',
    marginTop: '10px'
  },
  /* case form */
  // Container styles
  container: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: '#0f172a',
  },
  mainContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  pageContent: {
    padding: '2rem',
    overflowY: 'auto',
    maxHeight: 'calc(100vh - 64px)',
  },
  pageTitle: {
    fontSize: "1.5rem",   // ~24px

    fontWeight: 'bold',
    color: '#f1f0e8',
    marginBottom: '2rem',
  },

  // Form styles
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  section: {
    backgroundColor: '#1e293b',
    borderRadius: '12px',
    padding: '1.5rem',
    border: '1px solid #334155',
  },
  sectionTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#f8f7f2',
    marginBottom: '1.5rem',
    borderBottom: '2px solid #334155',
    paddingBottom: '0.5rem',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },

  // Input styles
  label: {
    fontSize: '0.875rem',
    fontWeight: '500',
    color: '#e2e8f0',
  },
  input: {
    padding: '0.75rem',
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '6px',
    color: '#e2e8f0',
    fontSize: '0.875rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  select: {
    padding: '0.75rem',
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '6px',
    color: '#e2e8f0',
    fontSize: '0.875rem',
    outline: 'none',
    cursor: 'pointer',
  },
  textarea: {
    padding: '0.75rem',
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '6px',
    color: '#e2e8f0',
    fontSize: '0.875rem',
    outline: 'none',
    resize: 'vertical',
    fontFamily: 'inherit',
  },

  // Button styles
  addButton: {
    padding: '0.75rem 1rem',
    backgroundColor: '#facc15',
    color: '#0f172a',
    border: 'none',
    borderRadius: '6px',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    whiteSpace: 'nowrap',
    transition: 'background-color 0.2s',
  },
  removeButton: {
    padding: '0.75rem',
    backgroundColor: '#dc2626',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addSmallButton: {
    padding: '0.5rem 0.75rem',
    backgroundColor: 'transparent',
    color: '#facc15',
    border: '1px solid #facc15',
    borderRadius: '6px',
    fontSize: '0.75rem',
    fontWeight: '500',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    marginTop: '0.5rem',
    width: 'fit-content',
  },
  createButton: {
    padding: '0.875rem 2rem',
    backgroundColor: '#facc15',
    color: '#0f172a',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  cancelButton: {
    padding: '0.875rem 2rem',
    backgroundColor: 'transparent',
    color: '#e2e8f0',
    border: '1px solid #334155',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },

  // Special layout styles
  clientRow: {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center',
  },
  opponentRow: {
    display: 'flex',
    gap: '0.5rem',
    marginBottom: '0.5rem',
  },

  // Multi-select styles
  multiSelect: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    padding: '0.75rem',
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '6px',
    maxHeight: '200px',
    overflowY: 'auto',
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#e2e8f0',
    fontSize: '0.875rem',
    cursor: 'pointer',
  },
  checkbox: {
    width: '16px',
    height: '16px',
    cursor: 'pointer',
  },

  // File upload styles
  dropZone: {
    border: '2px dashed #334155',
    borderRadius: '12px',
    padding: '3rem',
    textAlign: 'center',
    backgroundColor: '#0f172a',
    cursor: 'pointer',
    transition: 'all 0.3s',
    position: 'relative',
  },
  dropZoneActive: {
    borderColor: '#facc15',
    backgroundColor: '#1e293b',
  },
  dropZoneText: {
    color: '#94a3b8',
    fontSize: '0.875rem',
    marginTop: '1rem',
  },
  fileInput: {
    display: 'none',
  },
  uploadButton: {
    display: 'inline-block',
    marginTop: '1rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: '#facc15',
    color: '#0f172a',
    borderRadius: '6px',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  fileList: {
    marginTop: '1rem',
  },
  fileListTitle: {
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#e2e8f0',
    marginBottom: '0.75rem',
  },
  fileItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.75rem',
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '6px',
    marginBottom: '0.5rem',
  },
  fileInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  fileName: {
    color: '#e2e8f0',
    fontSize: '0.875rem',
    fontWeight: '500',
  },
  fileSize: {
    color: '#94a3b8',
    fontSize: '0.75rem',
  },
  fileRemoveButton: {
    padding: '0.5rem',
    backgroundColor: 'transparent',
    color: '#dc2626',
    border: '1px solid #dc2626',
    borderRadius: '4px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Action buttons
  actionButtons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'flex-end',
    marginTop: '1rem',
  },
};
