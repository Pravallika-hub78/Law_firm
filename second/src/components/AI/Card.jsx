// components/Card.jsx
import React, { useState } from 'react';
import {
  cardStyle,
  cardHoveredStyle,
  cardTitleStyle,
  cardDescriptionStyle,
  cardListStyle,
  buttonStyle,
  buttonHoverStyle,
  tagStyle
} from '../../styles/AI/AiassistantStyles';

const Card = ({ icon, title, description, features, buttonText, tag, onButtonClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isButtonHovered, setIsButtonHovered] = useState(false);

  return (
    <div
      style={isHovered ? cardHoveredStyle : cardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h3 style={cardTitleStyle}>
        {icon} {title}
      </h3>

      <p style={cardDescriptionStyle}>{description}</p>

      <ul style={cardListStyle}>
        {features.map((feature, index) => (
          <li key={index}>• {feature}</li>
        ))}
      </ul>

      {buttonText && (
        <button
          style={isButtonHovered ? { ...buttonStyle, ...buttonHoverStyle } : buttonStyle}
          onMouseEnter={() => setIsButtonHovered(true)}
          onMouseLeave={() => setIsButtonHovered(false)}
          onClick={onButtonClick}
        >
          {buttonText}
        </button>
      )}

      {tag && <span style={tagStyle}>{tag}</span>}
    </div>
  );
};

export default Card;