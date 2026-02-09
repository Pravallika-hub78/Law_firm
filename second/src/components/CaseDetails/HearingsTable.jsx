import React from "react";
import "../../styles/CaseDetail/TabNavigation.css";

export default function TabNavigation({ tabs, activeTab, onTabChange }) {
  return (
    <div className="tabs-container">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={
            activeTab === tab
              ? "tab-button tab-button-active"
              : "tab-button tab-button-inactive"
          }
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
