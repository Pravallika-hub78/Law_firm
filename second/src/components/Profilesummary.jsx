import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import { profileStyles } from '../styles/profileStyles';
import { commonStyles } from '../styles/commonStyles';

const ProfileSummary = ({ name, email, role, avatarLetter, onChangePhoto }) => {
  return (
    <section style={commonStyles.card}>
      <div style={profileStyles.profileAvatar}>
        <div style={profileStyles.avatarLg}>{avatarLetter}</div>
        <h3>{name}</h3>
        <p style={profileStyles.emailText}>{email}</p>
        <span style={commonStyles.badge}>{role}</span>

        <button style={commonStyles.btn} onClick={onChangePhoto}>
          <Camera size={16} style={{marginRight: '8px'}} /> Change Photo
        </button>
      </div>
    </section>
  );
};

export default ProfileSummary;