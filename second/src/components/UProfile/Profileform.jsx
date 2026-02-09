import React, { useState } from 'react';
import { UserCheck, Save, Lock } from 'lucide-react';
import {formStyles}  from '../../styles/formStyles';
import  {commonStyles}  from '../../styles/commonStyles';

const Profileform = ({ 
  formData, 
  onInputChange, 
  onUpdateProfile, 
  onLogoutAllSessions 
}) => {
  return (
    <section style={commonStyles.card}>
      <h3 style={commonStyles.cardTitle}>
        <UserCheck size={18} style={{marginRight: '8px'}} /> Profile Information
      </h3>

      <div style={formStyles.formGroup}>
        <label style={formStyles.label}>Full Name</label>
        <input
          style={formStyles.input}
          name="fullName"
          value={formData.fullName}
          onChange={onInputChange}
        />
      </div>

      <div style={formStyles.formGroup}>
        <label style={formStyles.label}>Email</label>
        <input
          style={{...formStyles.input, ...formStyles.inputDisabled}}
          name="email"
          value={formData.email}
          disabled
        />
      </div>

      <div style={formStyles.formGroup}>
        <label style={formStyles.label}>Phone Number</label>
        <input
          style={formStyles.input}
          name="phone"
          value={formData.phone}
          onChange={onInputChange}
        />
      </div>

      <div style={formStyles.formGroup}>
        <label style={formStyles.label}>Role</label>
        <select
          style={{...formStyles.input, ...formStyles.inputDisabled}}
          name="role"
          value={formData.role}
          disabled
        >
          <option>Administrator</option>
        </select>
      </div>

      <div style={formStyles.formGroup}>
        <label style={formStyles.label}>Change Password</label>
        <input
          style={formStyles.input}
          type="password"
          name="newPassword"
          placeholder="New password"
          value={formData.newPassword}
          onChange={onInputChange}
        />
      </div>

      <div style={formStyles.btnGroup}>
        <button 
          style={{...commonStyles.btn, ...commonStyles.btnPrimary}} 
          onClick={onUpdateProfile}
        >
          <Save size={16} style={{marginRight: '8px'}} /> Update Profile
        </button>
        <button 
          style={{...commonStyles.btn, ...commonStyles.btnDanger}} 
          onClick={onLogoutAllSessions}
        >
          <Lock size={16} style={{marginRight: '8px'}} /> Logout All Sessions
        </button>
      </div>
    </section>
  );
};

export default Profileform;