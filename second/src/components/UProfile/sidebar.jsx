import React, { useState } from 'react';
import { Scale, LayoutDashboard, FileText, Users, Calendar, DollarSign, Settings, Briefcase, CheckSquare,Folder,Brain, Shield, LogOut, ShieldCheck, } from 'lucide-react';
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

  <div onClick={() => navigate("/Admin")} style={styles.navItem}>
    <ShieldCheck size={18} />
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