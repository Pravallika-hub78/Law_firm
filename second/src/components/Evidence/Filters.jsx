import React from 'react';
import styles from '../../styles/Evidence/Filter.module.css';

const Filter = ({ filterType, setFilterType, filterCase, setFilterCase, cases, onApply, onReset }) => {
  return (
    <section className={styles.filters}>
      <select
        value={filterType}
        onChange={(e) => setFilterType(e.target.value)}
      >
        <option value="">All Types</option>
        <option value="Photo">Photo</option>
        <option value="Document">Document</option>
        <option value="Video">Video</option>
      </select>

      <select
        value={filterCase}
        onChange={(e) => setFilterCase(e.target.value)}
      >
        <option value="">All Cases</option>
        {cases.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <button onClick={onApply}>Apply</button>
      <button onClick={onReset}>Reset</button>
    </section>
  );
};

export default Filter;