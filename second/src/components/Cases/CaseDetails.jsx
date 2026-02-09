import React, { useState } from 'react';
import { ArrowLeft, Calendar, CheckSquare, FileText } from 'lucide-react';

export default function CaseDetails({ caseData, onBack }) {
  const [activeTab, setActiveTab] = useState('hearings');

  if (!caseData) return null;

  return (
    <section className="card">
      <button className="btn" onClick={onBack}>
        <ArrowLeft size={16} style={{ marginRight: '6px' }} />
        Back to Case List
      </button>
      <br />
      <br />
      <div style={{ marginBottom: '20px' }}>
        <h3>{caseData.title}</h3>
        <div style={{ marginTop: '12px', color: '#94a3b8', fontSize: '14px' }}>
          <p>Case No: {caseData.caseNo}</p>
          <p>Client: {caseData.client}</p>
          <p>Court: {caseData.court}</p>
          <p>Type: {caseData.type}</p>
          <p>Assigned Lawyer: {caseData.lawyer}</p>
          <p>
            Status: <span className={`badge ${caseData.status.toLowerCase()}`}>{caseData.status}</span>
          </p>
        </div>
      </div>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'hearings' ? 'active' : ''}`}
          onClick={() => setActiveTab('hearings')}
        >
          <Calendar size={16} style={{ marginRight: '6px' }} />
          Hearings
        </button>
        <button
          className={`tab ${activeTab === 'tasks' ? 'active' : ''}`}
          onClick={() => setActiveTab('tasks')}
        >
          <CheckSquare size={16} style={{ marginRight: '6px' }} />
          Tasks
        </button>
        <button
          className={`tab ${activeTab === 'documents' ? 'active' : ''}`}
          onClick={() => setActiveTab('documents')}
        >
          <FileText size={16} style={{ marginRight: '6px' }} />
          Documents
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'hearings' && (
          <div>
            <h4 style={{ marginBottom: '12px' }}>Upcoming Hearings</h4>
            <div style={{ padding: '12px', background: '#020617', borderRadius: '8px', marginBottom: '10px' }}>
              <p style={{ fontWeight: '600' }}>📅 Next Hearing: February 12, 2026</p>
              <p style={{ fontSize: '13px', color: '#94a3b8', marginTop: '6px' }}>
                Time: 10:30 AM | Court: {caseData.court}
              </p>
            </div>
            <div style={{ padding: '12px', background: '#020617', borderRadius: '8px' }}>
              <p style={{ fontWeight: '600' }}>📅 Previous Hearing: January 8, 2026</p>
              <p style={{ fontSize: '13px', color: '#94a3b8', marginTop: '6px' }}>
                Status: Completed | Next date scheduled
              </p>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div>
            <h4 style={{ marginBottom: '12px' }}>Case Tasks</h4>
            <div style={{ padding: '12px', background: '#020617', borderRadius: '8px', marginBottom: '10px' }}>
              <p>✔ Prepare arguments</p>
              <p style={{ fontSize: '13px', color: '#94a3b8', marginTop: '6px' }}>Due: February 10, 2026</p>
            </div>
            <div style={{ padding: '12px', background: '#020617', borderRadius: '8px', marginBottom: '10px' }}>
              <p>⏳ File response to petition</p>
              <p style={{ fontSize: '13px', color: '#94a3b8', marginTop: '6px' }}>Due: February 5, 2026</p>
            </div>
            <div style={{ padding: '12px', background: '#020617', borderRadius: '8px' }}>
              <p>⏳ Meet with client</p>
              <p style={{ fontSize: '13px', color: '#94a3b8', marginTop: '6px' }}>Due: February 3, 2026</p>
            </div>
          </div>
        )}

        {activeTab === 'documents' && (
          <div>
            <h4 style={{ marginBottom: '12px' }}>Case Documents</h4>
            <div style={{ padding: '12px', background: '#020617', borderRadius: '8px', marginBottom: '10px' }}>
              <p>📄 FIR.pdf</p>
              <p style={{ fontSize: '13px', color: '#94a3b8', marginTop: '6px' }}>Uploaded: December 15, 2025</p>
            </div>
            <div style={{ padding: '12px', background: '#020617', borderRadius: '8px', marginBottom: '10px' }}>
              <p>📄 Witness_Statement.pdf</p>
              <p style={{ fontSize: '13px', color: '#94a3b8', marginTop: '6px' }}>Uploaded: December 20, 2025</p>
            </div>
            <div style={{ padding: '12px', background: '#020617', borderRadius: '8px' }}>
              <p>📄 Court_Order.pdf</p>
              <p style={{ fontSize: '13px', color: '#94a3b8', marginTop: '6px' }}>Uploaded: January 8, 2026</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}