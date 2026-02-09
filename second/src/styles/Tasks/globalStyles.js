export const globalStyles = {
  container: {
    margin: 0,
    padding: 0,
    boxSizing: 'border-box',
    fontFamily: '"Crimson Pro", "Georgia", serif',
    background: '#0a0f1e',
    color: '#e5e7eb',
    display: 'flex',
    minHeight: '100vh',
  },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  content: {
    padding: '24px',
  },
  taskGrid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 2fr',
    gap: '20px',
  },
};