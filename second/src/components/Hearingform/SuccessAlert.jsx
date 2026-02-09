import React from 'react';
import { CheckCircle } from 'lucide-react';
import '../../styles/HearingForm/HearingForm.css';


export default function SuccessAlert({ message }) {
  return (
    <div className="success-alert">
      <CheckCircle size={20} />
      <span>{message}</span>
    </div>
  );
}