import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Search } from 'lucide-react';
import { styles } from '../styles/dashboardstyles';

export default function Topbar({ notifications }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate('/userprofile');
  };

  return (
    <div style={styles.topbar}>
      <div style={styles.topLeft}>
        <div style={styles.searchBox}>
          <input 
            type="text" 
            placeholder="Search cases, clients..." 
            style={styles.searchInput}
          />
          <Search size={16} style={styles.searchIcon} />
        </div>
      </div>
      
      <div style={styles.topRight}>
        <div style={styles.notification} onClick={() => setShowNotifications(!showNotifications)}>
          <Bell size={20} color="#facc15" />
          <span style={styles.notifCount}>{notifications.length}</span>
          {showNotifications && (
            <div style={styles.notifPanel}>
              {notifications.map((notif, i) => (
                <div key={i} style={styles.notifText}>{notif}</div>
              ))}
            </div>
          )}
        </div>
        
        <div style={styles.profile} onClick={handleProfileClick}>
          <div style={styles.avatar}>A</div>
          <span>Profile</span>
        </div>
      </div>
    </div>
  );
}