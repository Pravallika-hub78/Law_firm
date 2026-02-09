import React, { useState } from 'react';
import { Scale, LayoutDashboard, FileText, Users, Calendar, DollarSign, Settings, Briefcase, CheckSquare,Folder,Brain, Shield, LogOut, } from 'lucide-react';
import { styles } from '../../styles/dashboardstyles';
import { useNavigate } from "react-router-dom";


export default function Sidebar() {
  const navigate = useNavigate();
  return (
    <div style={styles.sidebar}>
      <div style={styles.brand}>
        <Scale size={36} color="#facc15" />
        <h2 style={styles.brandText}>LawFirm CMS</h2>
      </div>
      
      <nav style={styles.nav}>

  <div onClick={() => navigate("/Dashboard")} style={styles.navItem}>
    <LayoutDashboard size={18} />
    <span>Dashboard</span>
  </div>

  <div onClick={() => navigate("/Case")} style={styles.navItem}>
    <Briefcase size={18} />
    <span>Cases</span>
  </div>

  <div onClick={() => navigate("/Hearings")} style={styles.navItem}>
    <Calendar size={18} />
    <span>Hearings</span>
  </div>

  <div onClick={() => navigate("/Tasks")} style={styles.navItem}>
    <CheckSquare size={18} />
    <span>Tasks</span>
  </div>

  <div onClick={() => navigate("/Evidence")} style={styles.navItem}>
    <Folder size={18} />
    <span>Evidence</span>
  </div>

  <div onClick={() => navigate("/Documents")} style={styles.navItem}>
    <FileText size={18} />
    <span>Documents</span>
  </div>

  <div onClick={() => navigate("/Clients")} style={styles.navItem}>
    <Users size={18} />
    <span>Clients</span>
  </div>

  <div onClick={() => navigate("/AI")} style={styles.navItem}>
    <Brain size={18} />
    <span>AI</span>
  </div>

  <div onClick={() => navigate("/Billing")} style={styles.navItem}>
    <DollarSign size={18} />
    <span>Billing</span>
  </div>

  <div onClick={() => navigate("/Admin")} style={styles.navItem}>
    <Shield size={18} />
    <span>Admin</span>
  </div>

  <div onClick={() => navigate("/LoginPage")} style={styles.navItem}>
    <LogOut size={18} />
    <span>Logout</span>
  </div>

</nav>

    </div>
  );
}