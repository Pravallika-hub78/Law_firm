import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import Sidebar from '../components/Dashboard/Sidebar';
import Topbar from '../components/Dashboard/Topbar';
import HearingFormContent from '../components/Hearingform/HearingFormContent';
import SuccessAlert from '../components/Hearingform/SuccessAlert';
import ErrorAlert from '../components/Hearingform/ErrorAlert';
import '../styles/HearingForm/HearingForm.css';

export default function HearingForm() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get prefilled case data if coming from Case Detail page
  const prefilledCase = location.state?.caseId || null;
  const prefilledCaseName = location.state?.caseName || '';

  // Role-based access control
  const userRole = localStorage.getItem('userRole') || 'Associate';
  const allowedRoles = ['Super Admin', 'Partner', 'Associate', 'Admin/Clerk'];
  
  useEffect(() => {
    if (!allowedRoles.includes(userRole)) {
      navigate('/Dashboard');
    }
  }, [userRole, navigate]);

  const [showSuccess, setShowSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Notifications for topbar
  const [notifications] = useState([
    'Hearing scheduled for tomorrow',
    'New document uploaded to Case C001'
  ]);

  const handleSubmitSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      navigate('/Hearings', { 
        state: { 
          message: 'Hearing scheduled successfully' 
        } 
      });
    }, 2000);
  };

  const handleSubmitError = (error) => {
    setSubmitError(error);
  };

  return (
    <div className="hearing-form-container">
      <Sidebar />
      <div className="hearing-form-main">
        <Topbar notifications={notifications} />
        
        <div className="hearing-form-content">
          <div className="hearing-form-header">
            <h3 className="hearing-form-title">
              <Calendar className="title-icon" size={28} />
              Add Hearing
            </h3>
            <p className="hearing-form-subtitle">
              Schedule or update hearing details for your cases
            </p>
          </div>

          {showSuccess && <SuccessAlert message="Hearing scheduled successfully!" />}
          {submitError && <ErrorAlert message={submitError} />}

          <HearingFormContent
            prefilledCase={prefilledCase}
            prefilledCaseName={prefilledCaseName}
            userRole={userRole}
            onSubmitSuccess={handleSubmitSuccess}
            onSubmitError={handleSubmitError}
          />
        </div>
      </div>
    </div>
  );
}