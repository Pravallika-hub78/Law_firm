import React from 'react';

const DocumentTable = ({ documents, onEdit, onPreview }) => {
  return (
    <div className="table-container">
      <table className="document-table">
        <thead>
          <tr>
            <th>Document Name</th>
            <th>Case</th>
            <th>Type</th>
            <th>Uploaded By</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((doc, index) => (
            <tr key={index}>
              <td>
                <a href="#" className="doc-link">{doc.name}</a>
              </td>
              <td className="text-sm">{doc.case}</td>
              <td>
                <span className="tag">{doc.type}</span>
              </td>
              <td className="text-sm">{doc.by}</td>
              <td className="text-sm">{doc.date}</td>
              <td>
                <div className="action-buttons">
                  <button 
                    onClick={() => onEdit(index)}
                    className="action-btn"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => onPreview(index)}
                    className="action-btn"
                  >
                    Preview
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DocumentTable;