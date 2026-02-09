// styles/aiAssistantStyles.js

export const containerStyle = {
  background: '#020617',
  color: '#e5e7eb',
  margin: 0,
  fontFamily: '"Segoe UI", system-ui, sans-serif',
  display: 'flex',
  minHeight: '100vh'
};

export const sidebarStyle = {
  width: '260px',
  background: 'linear-gradient(180deg, #020617, #0f172a)',
  borderRight: '1px solid #1e293b',
  padding: '20px'
};

export const sidebarHeaderStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  marginBottom: '30px'
};

export const navStyle = {
  display: 'flex',
  flexDirection: 'column'
};

export const navLinkStyle = {
  display: 'flex',
  gap: '12px',
  padding: '12px',
  borderRadius: '8px',
  color: '#cbd5f5',
  textDecoration: 'none',
  fontSize: '14px',
  marginBottom: '6px'
};

export const navLinkActiveStyle = {
  ...navLinkStyle,
  color: '#facc15',
  background: '#1e293b'
};

export const mainStyle = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column'
};

export const topbarStyle = {
  height: '64px',
  borderBottom: '1px solid #1e293b',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 24px'
};

export const tagStyle = {
  fontSize: '11px',
  padding: '4px 10px',
  borderRadius: '12px',
  background: '#1e293b',
  color: '#facc15',
  display: 'inline-block'
};

export const contentStyle = {
  padding: '24px'
};

export const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '20px'
};

export const cardStyle = {
  background: '#020617',
  border: '1px solid #1e293b',
  borderRadius: '14px',
  padding: '20px',
  transition: '0.2s'
};

export const cardHoveredStyle = {
  ...cardStyle,
  borderColor: '#facc15',
  transform: 'translateY(-3px)'
};

export const cardTitleStyle = {
  fontSize: '16px',
  marginBottom: '8px',
  display: 'flex',
  alignItems: 'center',
  gap: '8px'
};

export const cardDescriptionStyle = {
  fontSize: '13px',
  color: '#94a3b8',
  marginBottom: '12px'
};

export const cardListStyle = {
  fontSize: '13px',
  color: '#cbd5f5',
  lineHeight: '1.6',
  paddingLeft: '0',
  listStyle: 'none'
};

export const buttonStyle = {
  marginTop: '12px',
  background: '#2563eb',
  border: 'none',
  padding: '8px 14px',
  borderRadius: '8px',
  color: '#fff',
  fontSize: '13px',
  cursor: 'pointer'
};

export const buttonHoverStyle = {
  background: '#1e40af'
};

export const backButtonStyle = {
  position: 'fixed',
  bottom: '20px',
  right: '20px',
  backgroundColor: '#007bff',
  color: 'white',
  padding: '10px 16px',
  textDecoration: 'none',
  borderRadius: '6px',
  fontSize: '16px',
  fontFamily: 'Arial, sans-serif'
};

export const backButtonHoverStyle = {
  backgroundColor: '#0056b3'
};