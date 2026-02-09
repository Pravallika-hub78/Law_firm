import React from 'react';
import { Filter } from 'lucide-react';
import { auditStyles } from '../../styles/AuditLog/auditLogStyles';

export default function AuditTable({ logs, onClearFilters }) {
  const getActionColor = (action) => {
    switch(action) {
      case 'Created': return '#10b981';
      case 'Updated': return '#3b82f6';
      case 'Deleted': return '#ef4444';
      case 'Generated': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  return (
    <div style={auditStyles.tableCard}>
      <div style={auditStyles.tableWrapper}>
        <table style={auditStyles.table}>
          <thead>
            <tr style={auditStyles.tableHeader}>
              <th style={auditStyles.th}>Timestamp</th>
              <th style={auditStyles.th}>User</th>
              <th style={auditStyles.th}>Action</th>
              <th style={auditStyles.th}>Entity Type</th>
              <th style={auditStyles.th}>Entity ID / Name</th>
              <th style={auditStyles.th}>Details</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} style={auditStyles.tableRow}>
                <td style={auditStyles.td}>
                  <div style={auditStyles.timestamp}>{log.timestamp}</div>
                </td>
                <td style={auditStyles.td}>
                  <div style={auditStyles.userCell}>
                    <div style={auditStyles.userAvatar}>
                      {log.user.charAt(0)}
                    </div>
                    <span>{log.user}</span>
                  </div>
                </td>
                <td style={auditStyles.td}>
                  <span style={{
                    ...auditStyles.actionBadge,
                    backgroundColor: `${getActionColor(log.action)}15`,
                    color: getActionColor(log.action),
                    borderColor: getActionColor(log.action)
                  }}>
                    {log.action}
                  </span>
                </td>
                <td style={auditStyles.td}>
                  <span style={auditStyles.entityType}>{log.entityType}</span>
                </td>
                <td style={auditStyles.td}>
                  <div style={auditStyles.entityCell}>
                    <div style={auditStyles.entityId}>{log.entityId}</div>
                    <div style={auditStyles.entityName}>{log.entityName}</div>
                  </div>
                </td>
                <td style={auditStyles.td}>
                  <span style={auditStyles.details}>{log.details}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {logs.length === 0 && (
          <div style={auditStyles.noResults}>
            <Filter size={48} color="#d1d5db" />
            <p>No audit logs found matching your filters</p>
            <button onClick={onClearFilters} style={auditStyles.clearFiltersBtn}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}