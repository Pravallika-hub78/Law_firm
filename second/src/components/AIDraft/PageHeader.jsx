import React from 'react';
import { FileText } from 'lucide-react';
import { styles } from '../../styles/AIDraft/AiDrafting';

const PageHeader = ({ userRole }) => {
  return (
    <div style={styles.pageHeader}>
      <div style={styles.headerLeft}>
        <FileText size={28} color="#facc15" />
        <h1 style={styles.pageTitle}>AI Drafting Workspace</h1>
      </div>
      <div style={styles.roleTag}>
        Role: {userRole}
      </div>
    </div>
  );
};

export default PageHeader;