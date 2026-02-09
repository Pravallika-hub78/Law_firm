export const modalOverlayStyle = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0,0,0,0.6)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000
};

export const modalBoxStyle = {
  background: '#020617',
  border: '1px solid #1e293b',
  borderRadius: '14px',
  padding: '20px',
  width: '420px'
};

export const inputStyle = {
  width: '100%',
  padding: '10px',
  marginBottom: '10px',
  background: '#020617',
  border: '1px solid #1e293b',
  color: '#fff',
  borderRadius: '8px',
  boxSizing: 'border-box'
};

export const modalActionsStyle = {
  display: 'flex',
  gap: '10px'
};

const modalBtnBaseStyle = {
  flex: 1,
  padding: '10px',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  color: '#fff'
};

export const saveBtnStyle = {
  ...modalBtnBaseStyle,
  background: '#2563eb'
};

export const cancelBtnStyle = {
  ...modalBtnBaseStyle,
  background: '#1e293b'
};