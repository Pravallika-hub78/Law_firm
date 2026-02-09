import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/CaseForm/Sidebar';
import Topbar from '../components/CaseForm/Topbar';
import CaseInformationSection from '../components/CaseForm/CaseInformationSection';
import PartyInformationSection from '../components/CaseForm/PartyInformationSection';
import TeamAssignmentSection from '../components/CaseForm/TeamAssignmentSection';
import CaseSummarySection from '../components/CaseForm/CaseSummarySection';
import DocumentUploadSection from '../components/CaseForm/DocumentUploadSection';
import { formStyles } from '../styles/formStyles';

export default function CreateNewCase() {
  const navigate = useNavigate();
  
  // Form state
  const [formData, setFormData] = useState({
    caseTitle: '',
    court: '',
    caseType: '',
    caseNumber: '',
    filingDate: '',
    client: '',
    opponentNames: [''],
    opponentAdvocate: '',
    assignedPartner: '',
    assignedAssociates: [],
    assignedInterns: [],
    summary: '',
  });

  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [showClientModal, setShowClientModal] = useState(false);

  // Notifications for topbar
  const notifications = [
    'New hearing scheduled for Case #12345',
    'Document uploaded to Case #67890',
  ];

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle opponent name changes
  const handleOpponentChange = (index, value) => {
    const newOpponents = [...formData.opponentNames];
    newOpponents[index] = value;
    setFormData(prev => ({
      ...prev,
      opponentNames: newOpponents
    }));
  };

  const addOpponentField = () => {
    setFormData(prev => ({
      ...prev,
      opponentNames: [...prev.opponentNames, '']
    }));
  };

  const removeOpponentField = (index) => {
    if (formData.opponentNames.length > 1) {
      const newOpponents = formData.opponentNames.filter((_, i) => i !== index);
      setFormData(prev => ({
        ...prev,
        opponentNames: newOpponents
      }));
    }
  };

  // Handle multi-select for associates and interns
  const handleMultiSelect = (field, value) => {
    const currentValues = formData[field];
    if (currentValues.includes(value)) {
      setFormData(prev => ({
        ...prev,
        [field]: currentValues.filter(v => v !== value)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: [...currentValues, value]
      }));
    }
  };

  // Form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    console.log('Uploaded files:', uploadedFiles);
    // Add your form submission logic here
    alert('Case created successfully!');
    navigate('/Case');
  };

  const handleCancel = () => {
    navigate('/Case');
  };

  return (
    <div style={formStyles.container}>
      <Sidebar />
      
      <div style={formStyles.mainContent}>
        <Topbar notifications={notifications} />
        
        <div style={formStyles.pageContent}>
          <h3 style={formStyles.pageTitle}>Create New Case</h3>
          
          <form onSubmit={handleSubmit} style={formStyles.form}>
            
            <CaseInformationSection
              formData={formData}
              handleInputChange={handleInputChange}
            />

            <PartyInformationSection
              formData={formData}
              handleInputChange={handleInputChange}
              handleOpponentChange={handleOpponentChange}
              addOpponentField={addOpponentField}
              removeOpponentField={removeOpponentField}
              setShowClientModal={setShowClientModal}
            />

            <TeamAssignmentSection
              formData={formData}
              handleInputChange={handleInputChange}
              handleMultiSelect={handleMultiSelect}
            />

            <CaseSummarySection
              formData={formData}
              handleInputChange={handleInputChange}
            />

            <DocumentUploadSection
              uploadedFiles={uploadedFiles}
              setUploadedFiles={setUploadedFiles}
            />

            {/* ACTION BUTTONS */}
            <div style={formStyles.actionButtons}>
              <button type="submit" style={formStyles.createButton}>
                Create Case
              </button>
              <button type="button" onClick={handleCancel} style={formStyles.cancelButton}>
                Cancel
              </button>
            </div>

          </form>
        </div>
      </div>

    </div>
  );
}