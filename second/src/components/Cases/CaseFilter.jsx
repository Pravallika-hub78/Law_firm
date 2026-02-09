import React, { useState } from 'react';

export default function CaseFilter({ onApply, onReset }) {
  const [filters, setFilters] = useState({
    caseNumber: '',
    clientName: '',
    court: '',
    caseType: '',
    status: '',
    assignedLawyer: '',
    practiceArea: ''
  });

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleApply = () => {
    if (onApply) onApply(filters);
  };

  const handleReset = () => {
    const resetFilters = {
      caseNumber: '',
      clientName: '',
      court: '',
      caseType: '',
      status: '',
      assignedLawyer: '',
      practiceArea: ''
    };
    setFilters(resetFilters);
    if (onReset) onReset();
  };

  return (
    <section className="card">
      <div className="filters">
        <input
          name="caseNumber"
          placeholder="Search Case Title/Client/Case Number"
          value={filters.caseNumber}
          onChange={handleChange}
        />
        <select name="court" value={filters.court} onChange={handleChange}>
          <option value="">Court</option>
          <option value="supreme">Supreme Court</option>
          <option value="high">High Court</option>
          <option value="district">District Court</option>
          <option value="family">Family Court</option>
          <option value="consumer">Consumer Court</option>
        </select>
        <select name="caseType" value={filters.caseType} onChange={handleChange}>
          <option value="">Case Type</option>
          <option value="criminal">Criminal</option>
          <option value="civil">Civil</option>
          <option value="family">Family</option>
          <option value="corporate">Corporate</option>
        </select>
        <select name="status" value={filters.status} onChange={handleChange}>
          <option value="">Status</option>
          <option value="active">Active</option>
          <option value="closed">Closed</option>
          <option value="hold">Hold</option>
        </select>
        <select name="assignedLawyer" value={filters.assignedLawyer} onChange={handleChange}>
          <option value="">Assigned Lawyer</option>
          <option value="advocate-a">Advocate A</option>
          <option value="advocate-b">Advocate B</option>
          <option value="advocate-c">Advocate C</option>
        </select>
        <select name="practiceArea" value={filters.practiceArea} onChange={handleChange}>
          <option value="">Practice Area</option>
          <option value="litigation">Litigation</option>
          <option value="corporate">Corporate</option>
          <option value="tax">Tax</option>
          <option value="property">Property</option>
          <option value="contracts">Contracts</option>
        </select>
        <div className="filter-actions">
          <button className="btn primary" onClick={handleApply}>
            Apply
          </button>
          <button className="btn" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>
    </section>
  );
}