import React from 'react';

const EvidenceDetails = ({ evidence }) => {
  if (!evidence) return null;

  return (
    <section className="card">
      <h3>Evidence Details</h3>
      <p
        style={{
          marginTop: '10px',
          fontSize: '14px',
          color: '#94a3b8',
          lineHeight: '1.8',
        }}
      >
        <b>ID:</b> {evidence.id}
        <br />
        <b>Case:</b> {evidence.case}
        <br />
        <b>Type:</b> {evidence.type}
        <br />
        <b>Submitted By:</b> {evidence.by}
        <br />
        <b>Description:</b> {evidence.desc}
      </p>
    </section>
  );
};

export default EvidenceDetails;