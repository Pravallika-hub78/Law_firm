import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/CaseDetails/Sidebar";
import Topbar from "../components/CaseDetails/Topbar";
import CaseHeaderCard from "../components/CaseDetails/CaseHeaderCard";
import FabMenu from "../components/CaseDetails/FabMenu";
import HearingsTable from "../components/CaseDetails/HearingsTable";
import Modal from "../components/CaseDetails/Modal";
import "../styles/CaseDetail/Casedetail.css";


export default function CaseDetails() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("null");
  const [showModal, setShowModal] = useState(false);
  const [showFab, setShowFab] = useState(false);

  const [hearings, setHearings] = useState([]);

  const [form, setForm] = useState({
    date: "", time: "", court: "", purpose: "", outcome: "", next: "", notes: "", order: ""
  });

  const [overview, setOverview] = useState({
    summary: "",
    caseNo: "1024",
    filingDate: "15 Jan 2025",
    caseType: "Criminal",
    practiceArea: "Criminal Law",
    court: "High Court Hyderabad",
    status: "Open",
    priority: "",
    petitioner: "",
    respondent: "",
    opponent: "",
    nextHearing: "",
    lastHearing: "",
  });

  const saveHearing = () => {
    setHearings([...hearings, form]);
    setForm({
      date: "",
      time: "",
      court: "",
      stage: "",
      outcome: "",
      next: "",
      notes: "",
      order: ""
    });
    setShowModal(false);
  };
  const tabs = [
    { key: "overview", label: "Overview" },
    { key: "hearings", label: "Hearings" },
    { key: "documents", label: "Documents" },
    { key: "tasks", label: "Tasks" },
    { key: "evidence", label: "Evidence" },
    { key: "drafts", label: "Drafts" },
    { key: "notes", label: "Notes" }
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#020617", color: "#e5e7eb" }}>
      <Sidebar />

      <div className="main">
        <Topbar title="Case Details" onBack={() => navigate(-1)} />

        <main className="content">
          <CaseHeaderCard
            title="State vs Rakesh Kumar"
            caseNumber="1024"
            filedDate="15 Jan 2025"
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            tabs={tabs}
          />

          {/* ================= OVERVIEW ================= */}
          {activeTab === "overview" && (
            <div className="section" style={{ position: "relative" }}>

              <h4>Case Summary</h4>
              <textarea
                maxLength={5000}
                value={overview.summary}
                onChange={(e) => setOverview({ ...overview, summary: e.target.value })}
                placeholder="Enter case summary (max 5000 characters)"
                style={{
                  width: "100%",
                  minHeight: 120,
                  padding: 12,
                  borderRadius: 8,
                  border: "1px solid #1e293b",
                  color: "#e5e7eb",
                  outline: "none",

                  background: "linear-gradient(135deg, #020617, #020617, #020617)",
                }}
              />

              {/* Case Details */}
              <h4 style={{ marginTop: 24 }}>Case Details</h4>
              <table className="simple-table">
                <tbody>
                  <tr><td>Case No</td><td>{overview.caseNo}</td></tr>
                  <tr><td>Filing Date</td><td>{overview.filingDate}</td></tr>
                  <tr><td>Case Type</td><td>{overview.caseType}</td></tr>
                  <tr><td>Practice Area</td><td>{overview.practiceArea}</td></tr>
                  <tr><td>Court</td><td>{overview.court}</td></tr>
                  <tr><td>Status</td><td>{overview.status}</td></tr>
                  <tr><td>Priority</td><td>{overview.priority || "-"}</td></tr>
                </tbody>
              </table>

              {/* Party info */}

              <h4 style={{ marginTop: 24 }}>Party Information</h4>

              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {[
                  { key: "petitioner", label: "Petitioner" },
                  { key: "respondent", label: "Respondent" },
                  { key: "opponent", label: "Opponent Details" },
                ].map((field) => (
                  <div key={field.key} style={{ flex: 1, minWidth: 220 }}>
                    <label style={{ fontSize: 13, color: "#94a3b8" }}>{field.label}</label>

                    <input
                    className="dark-input"
                      value={overview[field.key]}
                      onChange={(e) =>
                        setOverview({ ...overview, [field.key]: e.target.value })
                      }
                     
                    />
                  </div>
                ))}
              </div>
              {/* Important Dates */}

              <h4 style={{ marginTop: 24 }}>Important Dates</h4>

              <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>

                <div style={{ minWidth: 220 }}>
                  <label style={{ fontSize: 13, color: "#94a3b8" }}>
                    Filling  Date
                  </label>
                  <input
                  className="dark-input"
                    type="date"
                    value={overview.lastHearing}
                    onChange={(e) =>
                      setOverview({ ...overview, lastHearing: e.target.value })
                    }
                    
                  />
                </div>

                <div style={{ minWidth: 220 }}>
                  <label style={{ fontSize: 13, color: "#94a3b8" }}>
                    Next Hearing Date
                  </label>
                  <input
                  className="dark-input"
                    type="date"
                    value={overview.nextHearing}
                    onChange={(e) =>
                      setOverview({ ...overview, nextHearing: e.target.value })
                    }
                    
                  />
                </div>

                <div style={{ minWidth: 220 }}>
                  <label style={{ fontSize: 13, color: "#94a3b8" }}>
                    Last Hearing Date
                  </label>
                  <input
                  className="dark-input"
                    type="date"
                    value={overview.lastHearing}
                    onChange={(e) =>
                      setOverview({ ...overview, lastHearing: e.target.value })
                    }
                    
                  />
                </div>

              </div>



              {/* Linked Client */}
              <h4 style={{ marginTop: 24 }}>Linked Client</h4>

              <div
                onClick={() => navigate("/clients/1")}
                style={{
                  padding: 12,
                  border: "1px solid #1e293b",
                  borderRadius: 8,
                  cursor: "pointer",
                  maxWidth: 320
                }}
              >
                <strong>Ramesh Kumar</strong>
                <div>+91 98765 43210</div>
                <small>Individual Client</small>
              </div>

              {/* Quick Action FAB */}
              <div style={{ position: "absolute", bottom: 20, right: 20 }}>
                <FabMenu
                  open={showFab}
                  onToggle={() => setShowFab(!showFab)}
                  actions={[
                    { label: "Add Hearing", onClick: () => setShowModal(true) },
                    { label: "Upload Document", onClick: () => alert("Upload Document") },
                    { label: "Add Task", onClick: () => alert("Add Task") },
                    { label: "AI Draft", onClick: () => alert("AI Draft") },
                  ]}
                />
              </div>
            </div>
          )}

          {/* ================= HEARINGS TAB ================= */}

          {activeTab === "hearings" && (
            <div className="section">

              {/* Header */}
              <div className="hearings-header">
                <h4>Hearings</h4>

                <button className="btn blue-btn add-hearing-btn" onClick={() => setShowModal(true)}>
                  + Add Hearing
                </button>
              </div>

              {/* Table */}
              <table className="simple-table" style={{ width: "100%" }}>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Court</th>
                    <th>Stage</th>
                    <th>Outcome</th>
                    <th>Next Hearing</th>
                    <th>Notes</th>
                    <th>Orders</th>
                  </tr>
                </thead>

                <tbody>
                  {hearings.length === 0 && (
                    <tr>
                      <td colSpan="8" style={{ textAlign: "center", color: "#64748b" }}>
                        No hearings added yet
                      </td>
                    </tr>
                  )}

                  {hearings.map((h, i) => (
                    <tr
                      key={i}
                      style={{ cursor: "pointer" }}
                      onClick={() => navigate(`/hearing/${i}`)}
                    >
                      <td>{h.date}</td>
                      <td>{h.time}</td>
                      <td>{h.court}</td>
                      <td>{h.stage}</td>
                      <td>{h.outcome}</td>
                      <td>{h.next}</td>
                      <td>{h.notes}</td>
                      <td>
                        {h.order ? (
                          <a href={h.order} onClick={(e)=>e.stopPropagation()}>
                            View
                          </a>
                        ) : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "documents" && <div className="section"><h4>Documents</h4></div>}
          {activeTab === "tasks" && <div className="section"><h4>Tasks</h4></div>}
          {activeTab === "evidence" && <div className="section"><h4>Evidence</h4></div>}
          {activeTab === "drafts" && <div className="section"><h4>Drafts</h4></div>}
          {activeTab === "notes" && <div className="section"><h4>Notes</h4></div>}

        </main>
      </div>

      {/* Hearing Modal */}
      <Modal show={showModal} onClose={() => setShowModal(false)}>
        <h3>Add Hearing</h3>

        {Object.keys(form).map((k) => (
          <input
            key={k}
            placeholder={k}
            value={form[k]}
            onChange={(e) => setForm({ ...form, [k]: e.target.value })}
          />
        ))}

        <button className="btn success" onClick={saveHearing}>Save</button>
        <button className="btn" onClick={() => setShowModal(false)}>Cancel</button>
      </Modal>
    </div>
  );
}
