import React, { useState } from 'react';
import { Scale, LayoutDashboard, FileText, Users, Calendar, DollarSign, Settings, Briefcase, CheckSquare,Folder,Brain, Shield, LogOut, } from 'lucide-react';
import { styles } from '../../styles/dashboardstyles';
import { useNavigate } from "react-router-dom";
import "../../styles/Dashboard/Sidebar.css";



export default function Sidebar() {
  const navigate = useNavigate();
  return (
    <div style={styles.sidebar}>
      <div style={styles.brand}>
        <Scale size={36} color="#facc15" />
        <h2 style={styles.brandText}>LawFirm CMS</h2>
      </div>
      
      <nav style={styles.nav}>

  <div className="sidebar-item" onClick={() => navigate("/Dashboard")}>
  <LayoutDashboard size={18} />
  <span>Dashboard</span>
</div>


  <div className="sidebar-item" onClick={() => navigate("/Case")}>
  <Briefcase size={18} />
  <span>Cases</span>
</div>


 <div className="sidebar-item" onClick={() => navigate("/Hearings")}>
    <Calendar size={18} />
    <span>Hearings</span>
  </div>

  <div className="sidebar-item" onClick={() => navigate("/Tasks")}>
    <CheckSquare size={18} />
    <span>Tasks</span>
  </div>

  <div className="sidebar-item" onClick={() => navigate("/Evidence")}>
    <Folder size={18} />
    <span>Evidence</span>
  </div>

  <div className="sidebar-item" onClick={() => navigate("/Documents")}>
    <FileText size={18} />
    <span>Documents</span>
  </div>

  <div className="sidebar-item" onClick={() => navigate("/Clients")}>
    <Users size={18} />
    <span>Clients</span>
  </div>

  <div className="sidebar-item" onClick={() => navigate("/AI")}>
    <Brain size={18} />
    <span>AI</span>
  </div>

  <div className="sidebar-item" onClick={() => navigate("/Billing")}>
    <DollarSign size={18} />
    <span>Billing</span>
  </div>

  <div className="sidebar-item" onClick={() => navigate("/Admin")}>
    <Shield size={18} />
    <span>Admin</span>
  </div>

  <div className="sidebar-item" onClick={() => navigate("/LoginPage")}>
    <LogOut size={18} />
    <span>Logout</span>
  </div>

</nav>

    </div>
  );
}