import React, { useState } from 'react';
import { Scale, LayoutDashboard, FileText, Users, Calendar, DollarSign, Settings, Briefcase, CheckSquare,Folder,Brain, Shield, } from 'lucide-react';
import { styles } from '../styles/dashboardstyles';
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
          <button onclick ={() => navigate("/Dashboard")} style={styles.navLink}><LayoutDashboard size={18} /><span>Dashboard</span></button>

          <button onClick={() => navigate("/Case")} style={styles.navLink}><Briefcase size={18} /><span>Cases</span></button>
          
          <button onClick={() => navigate("/Hearings")} style={styles.navLink}><Calendar size={18} /><span>Hearings</span></button>
          
          <button onClick={() => navigate("/Tasks")} style={styles.navLink}><CheckSquare size={18} /><span>Tasks</span></button>
          
          <button onClick={() => navigate("/Evidence")} style={styles.navLink}><Folder size={18} /><span>Evidence</span></button>

          <button onClick={() => navigate("/Documents")} style={styles.navLink}><FileText size={18} /><span>Documents</span></button>
          
          <button onClick={() => navigate("/Clients")} style={styles.navLink}><Users size={18} /><span>Clients</span></button>
          
          <button onClick={() => navigate("/AI")} style={styles.navLink}><Brain size={18} /><span>AI</span></button>
          
          <button onClick={() => navigate("/Billing")} style={styles.navLink}><DollarSign size={18} /><span>Billing</span></button>
          
          <button onClick={() => navigate("/Admin")} style={styles.navLink}><Shield size={18} /><span>Admin</span></button>
      </nav>
    </div>
  );
}