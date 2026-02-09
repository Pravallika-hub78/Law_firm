export const modalStyles = {
  modal: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  modalContent: {
    width: '420px',
    background: '#020617',
    border: '1px solid #1e293b',
    borderRadius: '12px',
    padding: '20px'
  },
  modalTitle: {
    marginBottom: '16px'
  },
  input: {
    width: '100%',
    padding: '10px',
    background: '#020617',
    border: '1px solid #1e293b',
    color: '#e5e7eb',
    borderRadius: '8px',
    marginBottom: '12px',
    fontSize: '14px'
  },
  select: {
    width: '100%',
    padding: '10px',
    background: '#020617',
    border: '1px solid #1e293b',
    color: '#e5e7eb',
    borderRadius: '8px',
    marginBottom: '12px',
    fontSize: '14px'
  },
  modalActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '10px'
  },
  btn: {
    padding: '8px 14px',
    borderRadius: '8px',
    border: '1px solid #1e293b',
    background: '#020617',
    color: '#e5e7eb',
    cursor: 'pointer',
    fontSize: '13px'
  },
  btnPrimary: {
    background: '#2563eb',
    borderColor: '#2563eb'
  }
};