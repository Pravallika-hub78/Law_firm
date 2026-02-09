export const sidebarStyles = {
  sidebar: {
    width: '260px',
    background: 'linear-gradient(180deg, #020617, #0f172a)',
    borderRight: '1px solid #1e293b',
    padding: '20px'
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '30px'
  },
  nav: {
    display: 'flex',
    flexDirection: 'column'
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    borderRadius: '8px',
    color: '#cbd5e1',
    textDecoration: 'none',
    fontSize: '14px',
    marginBottom: '6px',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  navLinkActive: {
    background: '#1e293b',
    color: '#facc15'
  }
};