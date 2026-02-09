import React from 'react';
import { cardStyle } from '../../styles/Clients/TableStyles';

export default function ClientDetail() {
  return (
    <section style={cardStyle}>
      <h3>Client Details</h3>
      <p style={{ color: '#94a3b8' }}>Details loaded dynamically</p>
    </section>
  );
}