export const styles = {
  container: {
    display: "flex",
    height: "100vh",          // ✅ full screen height
    overflow: "hidden",       // ✅ prevent body scroll
  },

  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    height: "100vh",          // ✅ needed
    overflow: "hidden",       // ✅ needed
  },

  // ✅ Only this should scroll
  content: {
    flex: 1,
    overflowY: "auto",
    padding: "24px",
  },

  // keep your existing rows/grid styles...


  sidebar: {
  width: "260px",
  background: "linear-gradient(180deg, #374481, #0f172a)",
  borderRight: "1px solid #1e293b",
  padding: "20px",

  height: "100vh",        // full screen height
  overflowY: "auto",     // enable sidebar scrolling
  position: "sticky",
  top: 0,
},

  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '30px'
  },
  brandText: {
    fontFamily: 'Georgia, serif',
    fontSize: '20px',
    margin: 0
  },
  nav: {
    display: 'flex',
    flexDirection: 'column'
  },
  navItem: {
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "10px 14px",
  borderRadius: 8,
  cursor: "pointer",
  color: "#e5e7eb",
  transition: "0.2s",
},

navItemHover: {
  background: "#020617",
},

  
  topbar: {
    height: '64px',
    background: "linear-gradient(180deg, #374481, #0f172a)",
    borderBottom: '1px solid #1e293b',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px'
  },
  topLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  topRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  searchBox: {
    position: 'relative',
   
  },
  searchInput: {
    width: '260px',
    padding: '8px 36px 8px 12px',
    background: '#e2e4ec',
    border: '1px solid #edf0f5',
    borderRadius: '8px',
    color: '#0f0f0f',
    fontSize: '13px'
  },
  searchIcon: {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#080808'
  },
  notification: {
    position: 'relative',
    cursor: 'pointer'
  },
  notifCount: {
    position: 'absolute',
    top: '-5px',
    right: '-6px',
    background: '#ef4444',
    color: '#fff',
    fontSize: '10px',
    padding: '2px 6px',
    borderRadius: '50%'
  },
  notifPanel: {
    position: 'absolute',
    right: '0',
    top: '40px',
    background: '#edeef1',
    border: '1px solid #1e293b',
    borderRadius: '10px',
    width: '260px',
    zIndex: 20
  },
  notifText: {
    padding: '10px',
    borderBottom: '1px solid #1e293b',
    fontSize: '13px',
    color: '#000000'
  },
  profile: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer'
  },
  A: {
    position: "relative",
    cursor: "pointer",
  },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "#eece17",
    color: "Black",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },

  dropdown: {
    position: "absolute",
    top: "45px",
    right: 0,
    background: "#f5f4f1",
    borderRadius: "6px",
    padding: "6px 0",
    minWidth: "120px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
    zIndex: 10,
    
  },

  item: {
    padding: "8px 12px",
    fontSize: "13px",
    color: "Black",
  },
  row: {
    marginBottom: '24px'
  },
  rowGrid3: {
  display: "grid",
  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
  gap: "16px",
  alignItems: "stretch"
},

  rowGrid5: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '16px'
  },
  card: {
    background: "linear-gradient(180deg, #374481, #0f172a)",
    border: '1px solid #1e293b',
    borderRadius: '14px',
    padding: '18px',
    boxShadow: '0 10px 30px rgba(0,0,0,.4)'
  },
  sectionTitle: {
    fontSize: '16px',
    marginBottom: '12px',
    display: 'flex',
    gap: '8px',
    alignItems: 'center'
  },
  agendaList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  agendaItem: {
    display: 'flex',
    gap: '12px',
    padding: '10px',
    background: '#0f172a',
    borderRadius: '8px',
    border: '1px solid #1e293b'
  },
  agendaTime: {
    color: '#facc15',
    fontWeight: '600',
    minWidth: '80px'
  },
  agendaTask: {
    color: '#cbd5e1'
  },
  hearingsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  hearingItem: {
    padding: '10px',
    background: '#0f172a',
    borderRadius: '8px',
    border: '1px solid #1e293b'
  },
  hearingTime: {
    color: '#facc15',
    fontWeight: '600',
    marginBottom: '6px'
  },
  hearingDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  hearingCase: {
    color: '#e5e7eb',
    fontSize: '14px'
  },
  hearingMeta: {
    color: '#94a3b8',
    fontSize: '12px'
  },
  metric: {
    textAlign: 'center'
  },
  metricLabel: {
    fontSize: '13px',
    color: '#94a3b8',
    marginBottom: '6px'
  },
  metricValue: {
    fontSize: '24px',
    fontWeight: 'bold',
    margin: 0
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '13px'
  },
  th: {
    padding: '10px',
    borderBottom: '1px solid #1e293b',
    textAlign: 'left',
    color: '#94a3b8',
    fontWeight: '500'
  },
  td: {
    padding: '10px',
    borderBottom: '1px solid #1e293b',
    textAlign: 'left'
  },
  priorityBadge: {
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: '600',
    color: '#020617'
  },
  calendarHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '14px'
  },
  calendarBtn: {
    background: '#020617',
    border: '1px solid #1e293b',
    color: '#facc15',
    padding: '6px 12px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    marginLeft: '8px'
  },
  calendarGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: '6px',
    marginTop: '6px'
  },
  weekday: {
    textAlign: 'center',
    fontSize: '12px',
    fontWeight: '600',
    color: '#94a3b8',
    padding: '8px 0'
  },
  day: {
  width: "30px",
  height: "30px",
  borderRadius: "6px",
  fontSize: "11px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
},

daysGrid: {
  gap: "6px"
},

  fabButton: {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    background: '#facc15',
    color: '#020617',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(250, 204, 21, 0.4)',
    zIndex: 100,
    transition: 'transform 0.2s'
  },
  quickActionsMenu: {
    position: 'fixed',
    bottom: '100px',
    right: '30px',
    background: '#0f172a',
    border: '1px solid #1e293b',
    borderRadius: '12px',
    padding: '8px',
    zIndex: 99,
    boxShadow: '0 10px 30px rgba(0,0,0,.4)'
  },
  quickActionItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    borderRadius: '8px',
    cursor: 'pointer',
    color: '#cbd5e1',
    fontSize: '14px',
    whiteSpace: 'nowrap',
    transition: '0.2s'
  }
  
};
