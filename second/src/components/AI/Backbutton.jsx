// components/BackButton.jsx
import React, { useState } from 'react';
import { backButtonStyle, backButtonHoverStyle } from '../../styles/AI/AiassistantStyles';

const BackButton = ({ href = '#' }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={href}
      style={isHovered ? { ...backButtonStyle, ...backButtonHoverStyle } : backButtonStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      Back
    </a>
  );
};

export default BackButton;