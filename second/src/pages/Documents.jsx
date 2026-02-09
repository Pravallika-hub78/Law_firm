import React, { useState } from 'react';
import Sidebar from '../components/Documents/Sidebar';
import Topbar from '../components/Documents/Topbar';
import DocumentFilters from '../components/Documents/DocumentFilters';
import DocumentTable from '../components/Documents/DocumentTable';
import DocumentModal from '../components/Documents/DocumentModal';
import PreviewModal from '../components/Documents/PreviewModal';
import '../styles/Documents/App.css';

const DocumentsPage = () => {
  const [documents, setDocuments] = useState([
    {
      name: "HighCourt_Order_10Jan.pdf",
      case: "State vs Rakesh Kumar",
      type: "Order",
      by: "Admin",
      date: "10 Jan 2026",
      file: null
    },
    {
      name: "Petition_Draft_v2.pdf",
      case: "ABC Corp vs XYZ Ltd",
      type: "Petition",
      by: "Associate",
      date: "08 Jan 2026",
      file: null
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [previewContent, setPreviewContent] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    case: '',
    type: 'Order',
    by: '',
    file: null
  });

  const openForm = () => {
    setEditIndex(null);
    setFormData({ name: '', case: '', type: 'Order', by: '', file: null });
    setShowModal(true);
  };

  const closeForm = () => {
    setShowModal(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, file: URL.createObjectURL(file) }));
    }
  };

  const saveDoc = () => {
    const newDoc = {
      ...formData,
      date: new Date().toLocaleDateString('en-GB', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      })
    };

    if (editIndex !== null) {
      const updated = [...documents];
      updated[editIndex] = newDoc;
      setDocuments(updated);
    } else {
      setDocuments([...documents, newDoc]);
    }
    closeForm();
  };

  const editDoc = (index) => {
    setEditIndex(index);
    const doc = documents[index];
    setFormData({
      name: doc.name,
      case: doc.case,
      type: doc.type,
      by: doc.by,
      file: doc.file
    });
    setShowModal(true);
  };

  const previewDoc = (index) => {
    const doc = documents[index];
    setPreviewContent(doc.file);
    setShowPreview(true);
  };

  const handleFilter = () => {
    // Filter logic here
    console.log('Filtering documents...');
  };

  return (
    <div className="app-container">
      <Sidebar activeTab="documents" />
      
      <div className="main-content">
        <Topbar title="Documents" onNewClick={openForm} />
        
        <main className="content">
          <DocumentFilters onFilter={handleFilter} />
          <DocumentTable 
            documents={documents}
            onEdit={editDoc}
            onPreview={previewDoc}
          />
        </main>
      </div>

      <DocumentModal
        show={showModal}
        editMode={editIndex !== null}
        formData={formData}
        onInputChange={handleInputChange}
        onFileChange={handleFileChange}
        onSave={saveDoc}
        onClose={closeForm}
      />

      <PreviewModal
        show={showPreview}
        content={previewContent}
        onClose={() => setShowPreview(false)}
      />
    </div>
  );
};

export default DocumentsPage;