import React from 'react';

const Topbar = ({ title, onAddNew }) => {
  return (
    <header className="topbar">
      <h3>{title}</h3>

      {onAddNew && (
        <button className="new-btn" onClick={onAddNew}>
          + New Evidence
        </button>
      )}
    </header>
  );
};

export default Topbar;
