import React from "react";
import { Plus, Calendar, FileText, CheckSquare, Cpu } from "lucide-react";
import "../../styles/CaseDetail/fabMenu.css";

export default function FabMenu({ showFab, setShowFab, onAddHearing }) {
  return (
    <div className="fab-container">
      <div className="fab" onClick={() => setShowFab(!showFab)}>
        <Plus />
      </div>

      {showFab && (
        <div className="fab-options">
          <button className="fab-option" onClick={onAddHearing}>
            <Calendar size={14} /> Add Hearing
          </button>
          <button className="fab-option">
            <FileText size={14} /> Upload Document
          </button>
          <button className="fab-option">
            <CheckSquare size={14} /> Add Task
          </button>
          <button className="fab-option">
            <Cpu size={14} /> AI Draft
          </button>
        </div>
      )}
    </div>
  );
}
