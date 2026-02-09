import React from 'react';

const DocumentFilters = ({ onFilter }) => {
  return (
    <div className="filters">
      <input 
        type="text" 
        placeholder="Search document..." 
        className="filter-input"
      />
      <select className="filter-select">
        <option>All Cases</option>
      </select>
      <select className="filter-select">
        <option>All Types</option>
      </select>
      <select className="filter-select">
        <option>Uploaded By</option>
      </select>
      <button 
        onClick={onFilter}
        className="btn btn-primary"
      >
        Filter
      </button>
    </div>
  );
};

export default DocumentFilters;