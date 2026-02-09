import React from 'react';
import { AlertCircle } from 'lucide-react';
import '../../styles/HearingForm/HearingForm.css';


export default function ErrorAlert({ message }) {
  return (
    <div className="error-alert">
      <AlertCircle size={20} />
      <span>{message}</span>
    </div>
  );
}