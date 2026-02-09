import React from 'react';
import { topbarStyles } from '../../styles/Admin/TopbarStyles';

export default function Topbar({ title, actionButton }) {
  return (
    <header style={topbarStyles.topbar}>
      <h3>{title}</h3>
      {actionButton && actionButton}
    </header>
  );
}