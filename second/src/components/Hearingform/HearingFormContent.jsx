import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CaseSelector from './CaseSelector';
import DateTimeInputs from './DateTimeInputs';
import CourtStageInputs from './CourtStageInputs';
import OutcomeInput from './OutcomeInput';
import NextHearingInput from './NextHearingInput';
import FileUploadSection from './FileUploadSection';
import FormActions from './FormActions';
import { validateForm } from '../../Utils/hearingFormValidation';
import '../../styles/HearingForm/HearingForm.css';

export default function HearingFormContent({ 
  prefilledCase, 
  prefilledCaseName, 
  userRole,
  onSubmitSuccess,
  onSubmitError
}) {
  const navigate = useNavigate();

  // Form state
  const [formData, setFormData] = useState({
    caseId: prefilledCase || '',
    caseName: prefilledCaseName || '',
    hearingDate: '',
    hearingTime: '',
    court: '',
    stage: '',
    outcome: '',
    nextHearingDate: '',
    orderFile: null
  });

  const [errors, setErrors] = useState({});
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock data - replace with API calls
  const [cases] = useState([
    { id: 'C001', name: 'Smith vs. Johnson - Property Dispute' },
    { id: 'C002', name: 'ABC Corp vs. XYZ Ltd - Contract Breach' },
    { id: 'C003', name: 'State vs. Brown - Criminal Case' },
  ]);

  const courts = [
    'Supreme Court',
    'High Court - Civil',
    'High Court - Criminal',
    'District Court',
    'Family Court',
    'Consumer Court',
    'Tribunal'
  ];

  const stages = [
    'Mention',
    'Arguments',
    'Evidence',
    'Cross Examination',
    'Final Arguments',
    'Judgment',
    'Interim Order',
    'Case Management Hearing'
  ];

  // Handle input changes
  const handleChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }

    // Update case name when case is selected
    if (name === 'caseId') {
      const selectedCase = cases.find(c => c.id === value);
      setFormData(prev => ({
        ...prev,
        caseName: selectedCase ? selectedCase.name : ''
      }));
    }
  };

  // Handle file upload
  const handleFileUpload = (file, fileName) => {
    setFormData(prev => ({
      ...prev,
      orderFile: file
    }));
    setUploadedFileName(fileName);
    
    // Clear file error
    if (errors.orderFile) {
      setErrors(prev => ({
        ...prev,
        orderFile: ''
      }));
    }
  };

  // Remove uploaded file
  const handleRemoveFile = () => {
    setFormData(prev => ({
      ...prev,
      orderFile: null
    }));
    setUploadedFileName('');
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm(formData);
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Create hearing record
      const hearingData = {
        ...formData,
        createdAt: new Date().toISOString(),
        createdBy: userRole
      };

      console.log('Hearing created:', hearingData);

      // If next hearing date is filled, auto-create next hearing
      if (formData.nextHearingDate) {
        const nextHearingData = {
          caseId: formData.caseId,
          caseName: formData.caseName,
          hearingDate: formData.nextHearingDate,
          court: formData.court,
          stage: 'Mention',
          createdAt: new Date().toISOString(),
          createdBy: userRole,
          autoCreated: true
        };
        console.log('Next hearing auto-created:', nextHearingData);
      }

      onSubmitSuccess();

    } catch (error) {
      console.error('Error creating hearing:', error);
      onSubmitError('Failed to create hearing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/Hearings');
  };

  return (
    <form onSubmit={handleSubmit} className="hearing-form">
      <CaseSelector
        value={formData.caseId}
        cases={cases}
        error={errors.caseId}
        onChange={(value) => handleChange('caseId', value)}
        disabled={prefilledCase !== null}
      />

      <DateTimeInputs
        hearingDate={formData.hearingDate}
        hearingTime={formData.hearingTime}
        errors={errors}
        onChange={handleChange}
      />

      <CourtStageInputs
        court={formData.court}
        stage={formData.stage}
        courts={courts}
        stages={stages}
        errors={errors}
        onChange={handleChange}
      />

      <OutcomeInput
        value={formData.outcome}
        onChange={(value) => handleChange('outcome', value)}
      />

      <NextHearingInput
        value={formData.nextHearingDate}
        hearingDate={formData.hearingDate}
        error={errors.nextHearingDate}
        onChange={(value) => handleChange('nextHearingDate', value)}
      />

      <FileUploadSection
        fileName={uploadedFileName}
        error={errors.orderFile}
        onUpload={handleFileUpload}
        onRemove={handleRemoveFile}
      />

      <FormActions
        isSubmitting={isSubmitting}
        onCancel={handleCancel}
      />
    </form>
  );
}