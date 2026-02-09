import React from 'react';
import { filterStyles } from '../../styles/Tasks/filterStyles';

export default function TaskFilters({ filters, setFilters, onApply, onReset }) {
  return (
    <div style={filterStyles.filterCard}>
      <div style={filterStyles.filters}>
        <select
          style={filterStyles.filterSelect}
          value={filters.priority}
          onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
        >
          <option value="">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <select
          style={filterStyles.filterSelect}
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">All Status</option>
          <option value="open">Open</option>
          <option value="done">Done</option>
          <option value="hold">Hold</option>
        </select>

        <select
          style={filterStyles.filterSelect}
          value={filters.assignedTo}
          onChange={(e) => setFilters({ ...filters, assignedTo: e.target.value })}
        >
          <option value="">Assigned To</option>
          <option value="rahul">Adv. Rahul Verma</option>
          <option value="neha">Adv. Neha Singh</option>
        </select>

        <div style={filterStyles.filterActions}>
          <button style={filterStyles.filterBtn} onClick={onApply}>
            Apply
          </button>
          <button 
            style={{ ...filterStyles.filterBtn, ...filterStyles.filterBtnSecondary }}
            onClick={onReset}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}