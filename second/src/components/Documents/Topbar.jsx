import React from "react";
import "../../styles/Documents/App.css"

const Topbar = ({ title, onNewClick }) => {
  return (
    <header className="topbar">
      <h3>{title}</h3>

      <button onClick={onNewClick} className="new-btn">
        + New Document
      </button>
    </header>
  );
};

export default Topbar;
