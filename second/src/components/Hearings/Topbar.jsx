import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Search } from 'lucide-react';
import { styles } from '../../styles/dashboardstyles';

export default function Topbar({ notifications }) {
  const [showNotifications, setShowNotifications,] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate('/userprofile');
  };
  
  const handleNotificationClick = (notif) => {
    // Navigate to integration page when a notification is clicked
    navigate('/integration');
    setShowNotifications(false);
  };

  const handleBellClick = () => {
    // Toggle notification panel or navigate to integration page
    setShowNotifications(!showNotifications);
  };
  const handleMenuClick = (path) => {
    navigate(path); // Navigate to the given path
    setShowMenu(false); // Close the dropdown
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
        <div style={styles.notification} onClick={handleBellClick}>
          <Bell size={20} color="#facc15" />
          {notifications.length > 0 && (
            <span style={styles.notifCount}>{notifications.length}</span>
          )}
          {showNotifications && (
            <div style={styles.notifPanel}>
              {notifications.length > 0 ? (
                notifications.map((notif, i) => (
                  <div 
                    key={i} 
                    style={{...styles.notifText, cursor: 'pointer'}}
                    onClick={() => handleNotificationClick(notif)}
                  >
                    {notif}
                  </div>
                ))
              ) : (
                <div style={styles.notifText}>No notifications</div>
              )}
            </div>
          )}
        </div>
        
        {/* Avatar Dropdown */}
      {/* Avatar Dropdown */}
<div style={styles.A}>
  <div
    style={styles.avatar}
    onClick={() => setShowMenu((prev) => !prev)} // toggle dropdown on click
  >
    A
  </div>

  {showMenu && (
    <div style={styles.dropdown}>
      <div
        style={styles.item}
        onClick={() => handleMenuClick("/UserProfile")}
      >
        Profile
      </div>
      <div
        style={styles.item}
        onClick={() => handleMenuClick("/Admin")}
      >
        Settings
      </div>
    </div>
  )}
    </div>
      </div>
    </div>
  );
}