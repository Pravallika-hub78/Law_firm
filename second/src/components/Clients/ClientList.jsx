import React from 'react';
import { cardStyle, tableStyle, thStyle, tdStyle, linkStyle } from '../../styles/Clients/TableStyles';

export default function ClientList({ clients, onClientClick }) {
  return (
    <section style={cardStyle}>
      <h3>Client List</h3>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Client Name</th>
            <th style={thStyle}>Type</th>
            <th style={thStyle}>Phone</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Total Cases</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.id}>
              <td style={tdStyle}>
                <span onClick={onClientClick} style={linkStyle}>
                  {client.name}
                </span>
              </td>
              <td style={tdStyle}>{client.type}</td>
              <td style={tdStyle}>{client.phone}</td>
              <td style={tdStyle}>{client.email}</td>
              <td style={tdStyle}>{client.totalCases}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}