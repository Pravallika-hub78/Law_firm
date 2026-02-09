import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";

import '../../styles/Case/Table.css';
import '../../styles/Case/card.css';
import '../../styles/Case/Badge.css';
import '../../styles/Case/Button.css';



const CaseTable = ({ cases, onCaseClick, onEditCase, onDeleteCase }) => {
  const navigate = useNavigate();

  return (
    <section className="card">
      <h3>Case List</h3>
      <table>
        <thead>
          <tr>
            <th>Case Title</th>
            <th>Case No</th>
            <th>Client Name</th>
            <th>Court</th>
            <th>Next Hearing Date</th>
            <th>Status</th>
            <th>Assigned Lawyer</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cases.map((caseItem, index) => (
            <tr key={caseItem.id}>
              <td>
                <span
                  className="case-link"
                  onClick={() => navigate(`/CaseDetails`)}

                >
                  {caseItem.caseTitle}
                </span>
              </td>
              <td>{caseItem.caseNo}</td>
              <td>{caseItem.client}</td>
              <td>{caseItem.court}</td>
              <td>{caseItem.nextHearingDate}</td>
              
              <td>
                <span className={`badge ${caseItem.status.toLowerCase()}`}>
                  {caseItem.status}
                </span>
              </td>
              <td>{caseItem.assignedlawyer}</td>
              
              <td>
                <div className="action-buttons">
                <button className="btn" onClick={() => onEditCase(index)}>
                  Edit
                </button>
                <button
                  className="btn danger" onClick={() => onDeleteCase(caseItem.id)}>
                  Delete
                </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default CaseTable;