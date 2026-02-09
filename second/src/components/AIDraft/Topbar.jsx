import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Search, Scale } from 'lucide-react';
import { topbarStyles } from '../../styles/AIDraft/Topbar';

export default function Topbar({ notifications }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const navigate = useNavigate();

  const handleNotificationClick = (notif) => {
    navigate('/integration');
    setShowNotifications(false);
  };

  const handleBellClick = () => {
    setShowNotifications(!showNotifications);
  };

  const handleMenuClick = (path) => {
    navigate(path);
    setShowMenu(false);
  };

  return (
    <div style={topbarStyles.topbar}>
      {/* Logo and App Name */}
      <div style={topbarStyles.logoSection}>
        <div style={topbarStyles.logoContainer}>
          <Scale size={32} color="#facc15" strokeWidth={2.5} />
        </div>
        <span style={topbarStyles.appName}>LawFirm</span>
      </div>

      {/* Search Box */}
      <div style={topbarStyles.topLeft}>
        <div style={topbarStyles.searchBox}>
          <input 
            type="text" 
            placeholder="Search cases, clients..." 
            style={topbarStyles.searchInput}
          />
          <Search size={16} style={topbarStyles.searchIcon} />
        </div>
      </div>
      
      {/* Right Side - Notifications and Avatar */}
      <div style={topbarStyles.topRight}>
        <div style={topbarStyles.notification} onClick={handleBellClick}>
          <Bell size={20} color="#facc15" />
          {notifications.length > 0 && (
            <span style={topbarStyles.notifCount}>{notifications.length}</span>
          )}
          {showNotifications && (
            <div style={topbarStyles.notifPanel}>
              {notifications.length > 0 ? (
                notifications.map((notif, i) => (
                  <div 
                    key={i} 
                    style={{...topbarStyles.notifText, cursor: 'pointer'}}
                    onClick={() => handleNotificationClick(notif)}
                  >
                    {notif}
                  </div>
                ))
              ) : (
                <div style={topbarStyles.notifText}>No notifications</div>
              )}
            </div>
          )}
        </div>
        
        {/* Avatar Dropdown */}
        <div style={topbarStyles.A}>
          <div
            style={topbarStyles.avatar}
            onClick={() => setShowMenu((prev) => !prev)}
          >
            A
          </div>

          {showMenu && (
            <div style={topbarStyles.dropdown}>
              <div
                style={topbarStyles.item}
                onClick={() => handleMenuClick("/UserProfile")}
              >
                Profile
              </div>
              <div
                style={topbarStyles.item}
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