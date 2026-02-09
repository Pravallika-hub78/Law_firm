import React, { useState } from 'react';
import {styles} from '../../styles/dashboardstyles';

export default function MetricsGrid({ metrics }) {
  return (
    <div style={styles.rowGrid5}>
      {metrics.map((metric, i) => {
        const Icon = metric.icon;
        return (
          <div key={i} style={styles.card}>
            <div style={styles.metric}>
              <h4 style={styles.metricLabel}>{metric.label}</h4>
              <p style={styles.metricValue}>{metric.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}