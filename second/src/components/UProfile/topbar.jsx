import React, { useState } from 'react';
import { topbarStyles } from '../../styles/topbarStyles';

const topbar = ({ title, badgeText }) => {
  return (
    <header style={topbarStyles.topbar}>
      <h3>{title}</h3>
      {badgeText && <span style={topbarStyles.badge}>{badgeText}</span>}
    </header>
  );
};

export default topbar;