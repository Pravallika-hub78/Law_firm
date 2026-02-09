// components/Topbar.jsx
import React from 'react';
import { topbarStyle, tagStyle } from '../../styles/AI/AiassistantStyles';

const Topbar = ({ title, tagText }) => {
  return (
    <header style={topbarStyle}>
      <h3>{title}</h3>
      {tagText && <span style={tagStyle}>{tagText}</span>}
    </header>
  );
};

export default Topbar;