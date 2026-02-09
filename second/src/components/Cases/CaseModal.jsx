import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function CaseModal({ isOpen, onClose, onSave, editingCase }) {
  const emptyForm = {
    caseTitle: "",
    court: "",
    caseType: "",
    practiceArea: "",
    caseNo: "",
    filingDate: "",
    assignedLawyer: "",

    client: "",
    opponents: "",
    opponentAdvocate: "",

    partner: "",
    associates: "",
    interns: "",

    summary: "",

    documents: null
  };

  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (editingCase) {
      setFormData({ ...emptyForm, ...editingCase });
    } else {
      setFormData(emptyForm);
    }
  }, [editingCase, isOpen]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files : value
    });
  };

  const handleSubmit = () => {
    if (!formData.caseTitle || !formData.client || !formData.court || !formData.assignedLawyer) {
      alert("Please fill required fields");
      return;
    }

    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content large" onClick={(e) => e.stopPropagation()}>

        {/* HEADER */}
        <div className="modal-header">
          <h3>{editingCase ? "Edit Case" : "Create Case"}</h3>
          <button onClick={onClose} className="modal-close">
            <X size={20} />
          </button>
        </div>

        {/* SECTION 1 – CASE INFO */}
        <h4>Case Information</h4>
        <input name="caseNo" placeholder="Case Number" value={formData.caseNo} onChange={handleChange} />
        <input name="caseTitle" placeholder="Case Title *" value={formData.caseTitle} onChange={handleChange} />
        

        <select name="court" value={formData.court} onChange={handleChange}>
          <option value="">Select Court *</option>
          <option>Supreme Court</option>
          <option>High Court</option>
          <option>District Court</option>
        </select>

        <select name="caseType" value={formData.caseType} onChange={handleChange}>
          <option value="">Case Type</option>
          <option>Civil</option>
          <option>Criminal</option>
        </select>

        <select name="practiceArea" value={formData.practiceArea} onChange={handleChange}>
          <option value="">Practice Area</option>
          <option>Corporate</option>
          <option>Family</option>
          <option>Property</option>
        </select>

        

        
        <input type="date" name="nextHearingDate" placeholder="Next Hearing Date" value={formData.nextHearingDate} onChange={handleChange} />
        <input name="assignedLawyer" placeholder="Assigned Lawyer *" value={formData.assignedLawyer} onChange={handleChange} />
        <hr />

        {/* SECTION 2 – PARTY INFO */}
        <h4>Party Information</h4>

        <input name="client" placeholder="Client *" value={formData.client} onChange={handleChange} />

        <input name="opponents" placeholder="Opponent Names" value={formData.opponents} onChange={handleChange} />

        <input name="opponentAdvocate" placeholder="Opponent Advocate" value={formData.opponentAdvocate} onChange={handleChange} />

        <hr />

        {/* SECTION 3 – TEAM */}
        <h4>Team Assignment</h4>

        <input name="partner" placeholder="Assigned Partner" value={formData.partner} onChange={handleChange} />

        <input name="associates" placeholder="Assigned Associates (comma separated)" value={formData.associates} onChange={handleChange} />

        <input name="interns" placeholder="Assigned Interns" value={formData.interns} onChange={handleChange} />

        <hr />

        {/* SECTION 4 – SUMMARY */}
        <h4>Case Summary</h4>

        <textarea
          name="summary"
          placeholder="Summary / Description"
          value={formData.summary}
          onChange={handleChange}
          rows="4"
        />

        <hr />

        {/* SECTION 5 – DOCUMENTS */}
        <h4>Initial Documents</h4>

        <input type="file" name="documents" multiple onChange={handleChange} />

        {/* ACTIONS */}
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>
            Cancel
          </button>

          <button className="btn primary" onClick={handleSubmit}>
            {editingCase ? "Update Case" : "Create Case"}
          </button>
        </div>

      </div>
    </div>
  );
}
