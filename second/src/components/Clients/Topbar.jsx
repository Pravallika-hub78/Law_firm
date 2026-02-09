import React from 'react';
import { UserPlus } from 'lucide-react';
import { topBarStyle, btnPrimaryStyle } from '../../styles/Clients/TopbarStyles';

export default function TopBar({ title, buttonText, onButtonClick, ButtonIcon = UserPlus }) {
  return (
    <header style={topBarStyle}>
      <h3 style={{ margin: 0 }}>{title}</h3>
      <button onClick={onButtonClick} style={btnPrimaryStyle}>
        <ButtonIcon size={18} /> {buttonText}
      </button>
    </header>
  );
}