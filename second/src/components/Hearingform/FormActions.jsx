import React from 'react';
import { Save } from 'lucide-react';
import '../../styles/HearingForm/HearingForm.css';


export default function FormActions({ isSubmitting, onCancel }) {
  return (
    <div className="form-actions">
      <button
        type="button"
        onClick={onCancel}
        className="btn-cancel"
        disabled={isSubmitting}
      >
        Cancel
      </button>
      <button
        type="submit"
        className="btn-submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <div className="spinner"></div>
            Saving...
          </>
        ) : (
          <>
            <Save size={18} />
            Save Hearing
          </>
        )}
      </button>
    </div>
  );
}