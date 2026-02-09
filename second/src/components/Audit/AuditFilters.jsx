import React from 'react';
import { Calendar, Filter, X } from 'lucide-react';
import { auditStyles } from '../../styles/AuditLog/auditLogStyles';

export default function AuditFilters({
  selectedUser,
  setSelectedUser,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  selectedModule,
  setSelectedModule,
  users,
  modules,
  filteredCount,
  totalCount,
  onClearFilters
}) {
  const hasActiveFilters = selectedUser || startDate || endDate || selectedModule;

  return (
    <div style={auditStyles.filtersCard}>
      <div style={auditStyles.filtersHeader}>
        <div style={auditStyles.filterTitle}>
          <Filter size={20} color="#facc15" />
          <span>Filters</span>
        </div>
        {hasActiveFilters && (
          <button onClick={onClearFilters} style={auditStyles.clearBtn}>
            <X size={16} />
            Clear All
          </button>
        )}
      </div>

      <div style={auditStyles.filtersGrid}>
        {/* User Filter */}
        <div style={auditStyles.filterGroup}>
          <label style={auditStyles.filterLabel}>User</label>
          <select 
            value={selectedUser} 
            onChange={(e) => setSelectedUser(e.target.value)}
            style={auditStyles.filterSelect}
          >
            <option value="">All Users</option>
            {users.filter(u => u !== 'All Users').map(user => (
              <option key={user} value={user}>{user}</option>
            ))}
          </select>
        </div>

        {/* Date Range Filters */}
        <div style={auditStyles.filterGroup}>
          <label style={auditStyles.filterLabel}>Start Date</label>
          <div style={auditStyles.dateInputWrapper}>
            <Calendar size={16} style={auditStyles.dateIcon} />
            <input 
              type="date" 
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              style={auditStyles.dateInput}
            />
          </div>
        </div>

        <div style={auditStyles.filterGroup}>
          <label style={auditStyles.filterLabel}>End Date</label>
          <div style={auditStyles.dateInputWrapper}>
            <Calendar size={16} style={auditStyles.dateIcon} />
            <input 
              type="date" 
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              style={auditStyles.dateInput}
            />
          </div>
        </div>

        {/* Module Filter */}
        <div style={auditStyles.filterGroup}>
          <label style={auditStyles.filterLabel}>Module</label>
          <select 
            value={selectedModule} 
            onChange={(e) => setSelectedModule(e.target.value)}
            style={auditStyles.filterSelect}
          >
            <option value="">All Modules</option>
            {modules.filter(m => m !== 'All Modules').map(module => (
              <option key={module} value={module}>{module}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={auditStyles.resultsCount}>
        Showing <strong>{filteredCount}</strong> of <strong>{totalCount}</strong> entries
      </div>
    </div>
  );
}