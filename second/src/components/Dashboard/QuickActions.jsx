import React, { useState } from 'react';
import { Plus, X, FileText, Users, Calendar, DollarSign, Briefcase, Sparkle, FilePen } from 'lucide-react';
import { styles } from '../../styles/dashboardstyles';
import { useNavigate } from "react-router-dom";

export default function QuickActions() {
  const [showQuickActions, setShowQuickActions] = useState(false);
  const navigate = useNavigate();

  const quickActions = [
    { label: 'New Case', icon: Briefcase, path: "/NewCase" },
     { label: 'New Task', icon: FileText, path: "/NewTask" },
    { label: 'New Client', icon: Users, path: "/clients/new" },
    { label: 'Schedule Hearing', icon: Calendar, path: "/HearingForm" },
    { label: 'Create Invoice', icon: DollarSign, path: "/billing/new" },
    { label: 'New Draft', icon: FilePen, path: "/NewTask" },
  ];

  return (
    <>
      {/* Floating Quick Action Button */}
      <div 
        style={styles.fabButton}
        onClick={() => setShowQuickActions(!showQuickActions)}
      >
        {showQuickActions ? <X size={24} /> : <Plus size={24} />}
      </div>

      {/* Quick Actions Menu */}
      {showQuickActions && (
        <div style={styles.quickActionsMenu}>
          {quickActions.map((action, i) => {
            const Icon = action.icon;

            return (
              <div
                key={i}
                style={styles.quickActionItem}
                onClick={() => {
                  navigate(action.path);
                  setShowQuickActions(false);
                }}
              >
                <Icon size={20} />
                <span>{action.label}</span>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
