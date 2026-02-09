import React from 'react';
import styles from '../../styles/Evidence/Evidencetable.css';

const EvidenceTable = ({ evidenceList, onViewEvidence }) => {
  const getBadgeClass = (type) => {
    return `${styles.badge} ${styles[type.toLowerCase()]}`;
  };

  return (
    <section className="card">
      <h3>Evidence List</h3>
      <br />
      <div className={styles.tableContainer}>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Case</th>
              <th>Type</th>
              <th>Submitted By</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {evidenceList.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', color: '#94a3b8' }}>
                  No evidence found
                </td>
              </tr>
            ) : (
              evidenceList.map((e) => (
                <tr key={e.id}>
                  <td>{e.id}</td>
                  <td>{e.case}</td>
                  <td>
                    <span className={getBadgeClass(e.type)}>{e.type}</span>
                  </td>
                  <td>{e.by}</td>
                  <td>{e.date}</td>
                  <td>
                    <button className="btn" onClick={() => onViewEvidence(e)}>
                      View
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default EvidenceTable;