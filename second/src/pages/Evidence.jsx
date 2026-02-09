import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Evidence/Sidebar';
import Topbar from '../components/Evidence/Topbar';
import Filter from '../components/Evidence/Filters';
import EvidenceTable from '../components/Evidence/EvidenceTable';
import EvidenceDetails from '../components/Evidence/EvidenceDetails';
import Modal from '../components/Evidence/Modal';
import '../styles/Evidence/Evidencetable.css';
import '../styles/Evidence/Filter.module.css';
import '../styles/Evidence/global.css';
import '../styles/Evidence/Modal.module.css';

const EvidencePage = () => {
  const [evidenceList, setEvidenceList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvidence, setSelectedEvidence] = useState(null);
  const [filterType, setFilterType] = useState('');
  const [filterCase, setFilterCase] = useState('');

  const [formData, setFormData] = useState({
    case: '',
    type: 'Photo',
    by: '',
    desc: '',
  });

  useEffect(() => {
    setFilteredList(evidenceList);
  }, [evidenceList]);

  const openForm = () => {
    setFormData({ case: '', type: 'Photo', by: '', desc: '' });
    setIsModalOpen(true);
  };

  const closeForm = () => {
    setIsModalOpen(false);
  };

  const saveEvidence = () => {
    if (!formData.case || !formData.by || !formData.desc) {
      alert('Please fill in all fields');
      return;
    }

    const newEvidence = {
      id: `EV-${String(evidenceList.length + 1).padStart(3, '0')}`,
      case: formData.case,
      type: formData.type,
      by: formData.by,
      desc: formData.desc,
      date: new Date().toLocaleDateString(),
    };

    setEvidenceList([...evidenceList, newEvidence]);
    closeForm();
  };

  const applyFilter = () => {
    const filtered = evidenceList.filter(
      (e) =>
        (filterType === '' || e.type === filterType) &&
        (filterCase === '' || e.case === filterCase)
    );
    setFilteredList(filtered);
  };

  const resetFilter = () => {
    setFilterType('');
    setFilterCase('');
    setFilteredList(evidenceList);
  };

  const viewEvidence = (evidence) => {
    setSelectedEvidence(evidence);
  };

  const uniqueCases = [...new Set(evidenceList.map((e) => e.case))];

  return (
    <div className="flex min-h-screen bg-slate-950 text-gray-200">
      <Sidebar activePage="evidence" />

      <div className="main">
        <Topbar title="Evidence" onAddNew={openForm} />

        <main className="content">
          <Filter
            filterType={filterType}
            setFilterType={setFilterType}
            filterCase={filterCase}
            setFilterCase={setFilterCase}
            cases={uniqueCases}
            onApply={applyFilter}
            onReset={resetFilter}
          />

          <EvidenceTable
            evidenceList={filteredList}
            onViewEvidence={viewEvidence}
          />

          <br />

          <EvidenceDetails evidence={selectedEvidence} />
        </main>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeForm}
        formData={formData}
        setFormData={setFormData}
        onSave={saveEvidence}
      />
    </div>
  );
};

export default EvidencePage;