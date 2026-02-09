import React from 'react';
import styles from '../../styles/Hearings/HearingList.module.css';

export default function HearingList({ date, hearings, onEdit }) {
  if (!hearings || hearings.length === 0) return null;

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Hearings on {date}</h3>
      <div className={styles.list}>
        {hearings.map((hearing, index) => (
          <div key={index} className={styles.item}>
            <strong className={styles.caseName}>{hearing.case}</strong>
            <div className={styles.details}>
              {hearing.time} • {hearing.court}
            </div>
            <button 
              className={styles.editButton}
              onClick={() => onEdit(date, index)}
            >
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}