import React, { useState } from 'react';
import Sidebar from '../components/UProfile/sidebar';
import Topbar from '../components/UProfile/topbar';
import Profilesummary from '../components/Profilesummary';
import Profileform from '../components/UProfile/Profileform';
import BackButton from '../components/BackButton';
import {layoutStyles} from "../styles/layoutStyles";
import {profileStyles} from "../styles/profileStyles";


const UserProfile = () => {
  const [formData, setFormData] = useState({
    fullName: 'Admin User',
    email: 'admin@lawfirm.com',
    phone: '+91 98765 43210',
    role: 'Administrator',
    newPassword: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateProfile = () => {
    console.log('Updating profile:', formData);
    alert('Profile updated successfully!');
  };

  const handleLogoutAllSessions = () => {
    if (window.confirm('Are you sure you want to logout from all sessions?')) {
      console.log('Logging out from all sessions');
      alert('Logged out from all sessions');
    }
  };

  const handleChangePhoto = () => {
    console.log('Change photo clicked');
    alert('Photo upload functionality would be implemented here');
  };

  return (
    <div style={layoutStyles.body}>
      <Sidebar activeLink="profile" />

      <div style={layoutStyles.main}>
        <Topbar title="User Profile" badgeText="Admin" />

        <main style={layoutStyles.content}>
          <div style={profileStyles.profileGrid}>
            <Profilesummary
              name="Admin User"
              email="admin@lawfirm.com"
              role="System Administrator"
              avatarLetter="A"
              onChangePhoto={handleChangePhoto}
            />

            <Profileform
              formData={formData}
              onInputChange={handleInputChange}
              onUpdateProfile={handleUpdateProfile}
              onLogoutAllSessions={handleLogoutAllSessions}
            />
          </div>
        </main>
      </div>

      <BackButton href="#dashboard" />
    </div>
  );
};

export default UserProfile;