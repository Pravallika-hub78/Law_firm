import React from "react";
import "../../styles/CaseDetail/caseHeaderCard.css";

export default function CaseHeaderCard({ title, caseNumber, filedDate, activeTab, setActiveTab }) {
  const tabs = ["overview", "hearings","documents","tasks","evidence","drafts","notes"];
  return (
    <section className="case-header-card">
      <div className="header-top">
        <div className="case-info">
          <h3>{title}</h3>
          <p>Case #{caseNumber} • Filed {filedDate}</p>
        </div>
        <button className="export-btn">Export</button>
      </div>
      <div className="tabs">
        {tabs.map((t) => (
          <div
            key={t}
            className={`tab ${activeTab === t ? "active" : ""}`}
            onClick={() => setActiveTab(t)}
          >
            {t.toUpperCase()}
          </div>
        ))}
      </div>
    </section>
  );
}

