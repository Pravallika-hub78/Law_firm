import React, { useState } from 'react';
import Sidebar from '../components/Admin/Sidebar';
import Topbar from '../components/Dashboard/Topbar';
import AuditFilters from '../components/Audit/AuditFilters';
import AuditTable from '../components/Audit/AuditTable';
import { auditStyles } from '../styles/AuditLog/auditLogStyles';

export default function AuditLogs() {
  const [notifications] = useState([
    "New case assigned",
    "Hearing scheduled for tomorrow"
  ]);

  // Filter states
  const [selectedUser, setSelectedUser] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedModule, setSelectedModule] = useState('');

  // Sample audit log data
  const [auditLogs] = useState([
    {
      id: 1,
      timestamp: '2024-02-02 10:30:45',
      user: 'John Doe',
      action: 'Created',
      entityType: 'Case',
      entityId: '#123',
      entityName: 'Smith vs. Johnson',
      details: 'Created Case #123'
    },
    {
      id: 2,
      timestamp: '2024-02-02 09:15:22',
      user: 'Jane Smith',
      action: 'Updated',
      entityType: 'Hearing',
      entityId: '#456',
      entityName: 'Criminal Case Hearing',
      details: 'Updated Hearing date'
    },
    {
      id: 3,
      timestamp: '2024-02-02 08:45:10',
      user: 'Mike Johnson',
      action: 'Generated',
      entityType: 'AI Draft',
      entityId: '#789',
      entityName: 'Legal Brief',
      details: 'Generated AI Draft'
    },
    {
      id: 4,
      timestamp: '2024-02-01 16:20:33',
      user: 'Sarah Williams',
      action: 'Deleted',
      entityType: 'Document',
      entityId: '#321',
      entityName: 'Order_12_04_24.pdf',
      details: 'Deleted Document "Order_12_04_24.pdf"'
    },
    {
      id: 5,
      timestamp: '2024-02-01 14:55:18',
      user: 'John Doe',
      action: 'Created',
      entityType: 'Invoice',
      entityId: '#INV-001',
      entityName: 'Legal Services Invoice',
      details: 'Created Invoice #INV-001'
    },
    {
      id: 6,
      timestamp: '2024-02-01 13:10:05',
      user: 'Jane Smith',
      action: 'Updated',
      entityType: 'Client',
      entityId: '#CL-045',
      entityName: 'ABC Corporation',
      details: 'Updated Client contact information'
    },
    {
      id: 7,
      timestamp: '2024-02-01 11:30:42',
      user: 'Mike Johnson',
      action: 'Generated',
      entityType: 'AI Analysis',
      entityId: '#AA-012',
      entityName: 'Case Risk Assessment',
      details: 'Generated AI Case Risk Assessment'
    },
    {
      id: 8,
      timestamp: '2024-02-01 10:05:15',
      user: 'Sarah Williams',
      action: 'Created',
      entityType: 'Hearing',
      entityId: '#H-078',
      entityName: 'Preliminary Hearing',
      details: 'Created Hearing #H-078'
    }
  ]);

  const users = ['All Users', 'John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Williams'];
  const modules = ['All Modules', 'Cases', 'Hearings', 'Billing', 'AI', 'Documents', 'Clients'];

  // Filter logic
  const filteredLogs = auditLogs.filter(log => {
    const userMatch = !selectedUser || selectedUser === 'All Users' || log.user === selectedUser;
    const moduleMatch = !selectedModule || selectedModule === 'All Modules' || 
      (selectedModule === 'Cases' && log.entityType === 'Case') ||
      (selectedModule === 'Hearings' && log.entityType === 'Hearing') ||
      (selectedModule === 'Billing' && log.entityType === 'Invoice') ||
      (selectedModule === 'AI' && (log.entityType === 'AI Draft' || log.entityType === 'AI Analysis')) ||
      (selectedModule === 'Documents' && log.entityType === 'Document') ||
      (selectedModule === 'Clients' && log.entityType === 'Client');
    
    // Date filtering
    let dateMatch = true;
    if (startDate || endDate) {
      const logDate = new Date(log.timestamp);
      if (startDate) {
        const start = new Date(startDate);
        dateMatch = dateMatch && logDate >= start;
      }
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        dateMatch = dateMatch && logDate <= end;
      }
    }
    
    return userMatch && moduleMatch && dateMatch;
  });

  const handleClearFilters = () => {
    setSelectedUser('');
    setStartDate('');
    setEndDate('');
    setSelectedModule('');
  };

  return (
    <div style={auditStyles.container}>
      <Sidebar />
      <div style={auditStyles.mainContent}>
        <Topbar notifications={notifications} />
        
        <div style={auditStyles.content}>
          {/* Page Header */}
          <div style={auditStyles.header}>
            <h1 style={auditStyles.title}>Audit Logs</h1>
            <p style={auditStyles.subtitle}>Track all system activities and changes</p>
          </div>

          {/* Filters Section */}
          <AuditFilters
            selectedUser={selectedUser}
            setSelectedUser={setSelectedUser}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            selectedModule={selectedModule}
            setSelectedModule={setSelectedModule}
            users={users}
            modules={modules}
            filteredCount={filteredLogs.length}
            totalCount={auditLogs.length}
            onClearFilters={handleClearFilters}
          />

          {/* Audit Logs Table */}
          <AuditTable
            logs={filteredLogs}
            onClearFilters={handleClearFilters}
          />
        </div>
      </div>
    </div>
  );
}