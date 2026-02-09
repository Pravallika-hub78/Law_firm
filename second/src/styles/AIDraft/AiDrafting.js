export const styles = {
  // Container
  container: {
    minHeight: '100vh',
    backgroundColor: '#0f172a',
    fontFamily: 'Arial, sans-serif',
  },
  pageContent: {
    padding: '20px',
    marginTop: '60px',
  },

  // Page Header
  pageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    padding: '0 8px',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  pageTitle: {
    fontSize: '28px',
    fontWeight: '600',
    color: '#f8fafc',
    margin: 0,
  },
  roleTag: {
    backgroundColor: '#1e293b',
    color: '#facc15',
    padding: '8px 16px',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
  },

  // Main Content Grid
  mainContent: {
    display: 'grid',
    gridTemplateColumns: '300px 1fr 320px',
    gap: '20px',
    height: 'calc(100vh - 160px)',
  },

  // Panels
  leftPanel: {
    backgroundColor: '#1e293b',
    borderRadius: '8px',
    padding: '20px',
    overflowY: 'auto',
  },
  centerPanel: {
    backgroundColor: '#1e293b',
    borderRadius: '8px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  rightPanel: {
    backgroundColor: '#1e293b',
    borderRadius: '8px',
    padding: '20px',
    overflowY: 'auto',
  },
  panelHeader: {
    marginBottom: '20px',
    paddingBottom: '12px',
    borderBottom: '1px solid #334155',
  },
  panelTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#f8fafc',
    margin: 0,
  },

  // Form Elements
  formGroup: {
    marginBottom: '16px',
  },
  label: {
    display: 'block',
    color: '#cbd5e1',
    fontSize: '14px',
    fontWeight: '500',
    marginBottom: '6px',
  },
  required: {
    color: '#ef4444',
  },
  select: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '6px',
    color: '#f8fafc',
    fontSize: '14px',
    outline: 'none',
  },
  textarea: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '6px',
    color: '#f8fafc',
    fontSize: '14px',
    resize: 'vertical',
    outline: 'none',
    fontFamily: 'Arial, sans-serif',
  },

  // Prompt Section
  promptSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  promptBox: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '6px',
    color: '#f8fafc',
    fontSize: '14px',
    resize: 'none',
    outline: 'none',
    fontFamily: 'Arial, sans-serif',
  },
  generateButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '12px 24px',
    backgroundColor: '#facc15',
    color: '#0f172a',
    border: 'none',
    borderRadius: '6px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  warningBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px',
    backgroundColor: '#422006',
    border: '1px solid #78350f',
    borderRadius: '6px',
    color: '#fbbf24',
    fontSize: '13px',
  },

  // Editor Section
  editorSection: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  editor: {
    flex: 1,
    width: '100%',
    padding: '16px',
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '6px',
    color: '#f8fafc',
    fontSize: '14px',
    lineHeight: '1.6',
    resize: 'none',
    outline: 'none',
    fontFamily: 'monospace',
  },

  // Metadata Section
  metadataSection: {
    marginBottom: '24px',
  },
  metadataItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    marginBottom: '16px',
  },
  metadataLabel: {
    color: '#94a3b8',
    fontSize: '13px',
    fontWeight: '500',
  },
  metadataValue: {
    color: '#f8fafc',
    fontSize: '14px',
  },
  statusSelect: {
    padding: '8px',
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '6px',
    color: '#f8fafc',
    fontSize: '14px',
    outline: 'none',
  },

  // Actions Section
  actionsSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  actionsTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#f8fafc',
    marginBottom: '8px',
  },
  actionButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '12px',
    backgroundColor: '#334155',
    color: '#f8fafc',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  finalButton: {
    backgroundColor: '#16a34a',
  },
  disabledButton: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },

  // Download Section
  downloadSection: {
    marginTop: '12px',
    paddingTop: '16px',
    borderTop: '1px solid #334155',
  },
  downloadTitle: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#cbd5e1',
    marginBottom: '8px',
  },
  downloadButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    padding: '10px',
    backgroundColor: '#0f172a',
    color: '#f8fafc',
    border: '1px solid #334155',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    marginBottom: '8px',
    width: '100%',
    transition: 'all 0.2s',
  },

  // Spinner
  spinner: {
    width: '16px',
    height: '16px',
    border: '2px solid #0f172a',
    borderTop: '2px solid transparent',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
};