import React from "react";
import '../../styles/Hearings/Filter.css'

export default function CalendarFilters({ today, changeMonth }) {
  return (
    <div className="filter-card">
      <div className="filter-controls">

        {/* LEFT CONTROLS */}
        <div className="filter-left">
          <button onClick={today}>Today</button>
          
          <select>
            <option>Month</option>
            <option>Week</option>
          </select>
        </div>

        {/* RIGHT FILTERS */}
        <div className="filter-right">
          <select>
            <option>Court</option>
          </select>

          <select>
            <option>Assigned Lawyer</option>
          </select>

          <select>
            <option>Practice Area</option>
          </select>

          <select>
            <option>Case</option>
          </select>
        </div>

      </div>
    </div>
  );
}
