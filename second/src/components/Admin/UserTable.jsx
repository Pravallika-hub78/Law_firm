import React from 'react';
import { tableStyles } from '../../styles/Admin/Tablestyles';

export default function UserTable({ users, onEdit }) {
  return (
    <table style={tableStyles.table}>
      <thead>
        <tr>
          <th style={tableStyles.th}>Name</th>
          <th style={tableStyles.th}>Email</th>
          <th style={tableStyles.th}>Role</th>
          <th style={tableStyles.th}>Status</th>
          <th style={tableStyles.th}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map(user => (
          <tr key={user.id}>
            <td style={tableStyles.td}>{user.name}</td>
            <td style={tableStyles.td}>{user.email}</td>
            <td style={tableStyles.td}>
              <span style={{...tableStyles.badge, ...tableStyles.badgeRole}}>
                {user.role}
              </span>
            </td>
            <td style={tableStyles.td}>
              <span style={{
                ...tableStyles.badge,
                ...(user.status === 'Active' ? tableStyles.badgeActive : tableStyles.badgeDisabled)
              }}>
                {user.status}
              </span>
            </td>
            <td style={tableStyles.td}>
              <button style={tableStyles.btn} onClick={() => onEdit(user)}>
                Edit
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}