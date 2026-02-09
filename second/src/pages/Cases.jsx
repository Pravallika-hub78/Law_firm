import React, { useState } from 'react';
import Sidebar from '../components/Cases/Sidebar';
import Topbar from '../components/Cases/Topbar';
import CaseFilter from '../components/Cases/CaseFilter';
import CaseTable from '../components/Cases/CaseTable';
import CaseDetails from '../components/Cases/CaseDetails';
import CaseModal from '../components/Cases/CaseModal';
import FloatingActionButton from '../components/Dashboard/QuickActions';
import { useNavigate,navigate } from "react-router-dom";


// Import all styles
import '../styles/Case/Global.css';
import '../styles/Case/Table.css';
import '../styles/Case/Filter.css';
import '../styles/Case/Modal.css';
import '../styles/Case/Tab.css';
import '../styles/Case/Topbar.css';

export default function Cases() {
  const [cases, setCases] = useState([
    {
      id: 1,
      caseTitle: 'State vs Rakesh Kumar',
      caseNo: '1024',
      client: 'Rakesh Kumar',
      court: 'High Court',
      nextHearingDate:'Jan 26',
      status: 'Active',
      lawyer: 'Advocate A' 
      
    },
  ]);

  const [filteredCases, setFilteredCases] = useState(cases);
  const [showModal, setShowModal] = useState(false);
  const [showCaseDetails, setShowCaseDetails] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);
  const [editingCase, setEditingCase] = useState(null);

  const notifications = [
    'New case assignment: Williams Estate',
    'Payment received: Johnson Corp ($15,000)',
    'Hearing rescheduled: Anderson vs Tech',
    'Document ready for review'
  ];

  
  const handleDeleteCase = (caseId) => {
  if (window.confirm("Are you sure?")) {
    setCases(prev => prev.filter(c => c.id !== caseId));
    setFilteredCases(prev => prev.filter(c => c.id !== caseId));
  }
};

 

  const handleOpenNewCase = () => {
    setEditingCase(null);
    setShowModal(true);
  };

  const handleViewCase = (caseItem) => {
    setSelectedCase(caseItem);
    setShowCaseDetails(true);
  };

  const handleEditCase = (caseItem) => {
    setEditingCase(caseItem);
    setShowModal(true);
  };

  const handleSaveCase = (formData) => {
    if (editingCase) {
      // Update existing case
      setCases(
        cases.map((c) =>
          c.id === editingCase.id ? { ...c, ...formData } : c
        )
      );
      setFilteredCases(
        filteredCases.map((c) =>
          c.id === editingCase.id ? { ...c, ...formData } : c
        )
      );
    } else {
      // Add new case
      const newCase = {
        id: Date.now(),
        ...formData,
        status: 'Active'
      };
      setCases([...cases, newCase]);
      setFilteredCases([...filteredCases, newCase]);
    }
    setShowModal(false);
  };

  const handleApplyFilters = (filters) => {
    let filtered = [...cases];

    if (filters.caseNumber) {
      filtered = filtered.filter((c) =>
        c.caseNo.toLowerCase().includes(filters.caseNumber.toLowerCase())
      );
    }
    if (filters.clientName) {
      filtered = filtered.filter((c) =>
        c.client.toLowerCase().includes(filters.clientName.toLowerCase())
      );
    }
    if (filters.court) {
      filtered = filtered.filter((c) => c.court === filters.court);
    }
    if (filters.caseType) {
      filtered = filtered.filter((c) => c.type === filters.caseType);
    }
    if (filters.status) {
      filtered = filtered.filter((c) => c.status.toLowerCase() === filters.status.toLowerCase());
    }
    if (filters.assignedLawyer) {
      filtered = filtered.filter((c) => c.lawyer === filters.assignedLawyer);
    }

    setFilteredCases(filtered);
  };

  const handleResetFilters = () => {
    setFilteredCases(cases);
  };

  const handleBackToList = () => {
    setShowCaseDetails(false);
    setSelectedCase(null);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#020617', color: '#e5e7eb' }}>
      <Sidebar activePage="cases" />
      <div className="main">
        <Topbar notifications={notifications} />

        <main className="content">
          {!showCaseDetails ? (
            <>
            <div className="cases-header">
  <h1 className="cases-title">Cases</h1>

  <button className="new-case-btn"onClick={() => handleOpenNewCase(true)}>
    + New Case
  </button>
</div>
            <br />
              <CaseFilter onApply={handleApplyFilters} onReset={handleResetFilters} />
              <CaseTable
                cases={filteredCases}
                onViewCase={handleViewCase}
                onEditCase={handleEditCase}
                onDeleteCase={handleDeleteCase}
              />
            </>
          ) : (
            <CaseDetails caseData={selectedCase} onBack={handleBackToList} />
          )}
        </main>
      </div>

      <CaseModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSave={handleSaveCase}
        editingCase={editingCase}
      />

      <FloatingActionButton
        onNewCase={handleOpenNewCase}
        onAddHearing={() => alert('Add Hearing functionality')}
        onUploadDocument={() => alert('Upload Document functionality')}
        onAddTask={() => alert('Add Task functionality')}
      />
    </div>
  );
}  