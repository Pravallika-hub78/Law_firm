/**
 * Validation utilities for Hearing Form
 */

export const validateDate = (date, fieldName) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const selectedDate = new Date(date);
  
  if (fieldName === 'hearingDate' && selectedDate < today) {
    return 'Hearing date cannot be in the past';
  }
  return '';
};

export const validateNextHearingDate = (currentDate, nextDate) => {
  if (!nextDate) return '';
  
  const current = new Date(currentDate);
  const next = new Date(nextDate);
  
  if (next <= current) {
    return 'Next hearing date must be after current hearing date';
  }
  
  // Check if it's a weekend (optional validation)
  const day = next.getDay();
  if (day === 0 || day === 6) {
    return 'Next hearing date should be a weekday';
  }
  
  return '';
};

export const validateFile = (file) => {
  if (!file) return '';
  
  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
  const maxSize = 10 * 1024 * 1024; // 10MB

  if (!allowedTypes.includes(file.type)) {
    return 'Only PDF and image files are allowed';
  }
  
  if (file.size > maxSize) {
    return 'File size must be less than 10MB';
  }
  
  return '';
};

export const validateForm = (formData) => {
  const errors = {};

  // Required field validations
  if (!formData.caseId) {
    errors.caseId = 'Case selection is required';
  }

  if (!formData.hearingDate) {
    errors.hearingDate = 'Hearing date is required';
  } else {
    const dateError = validateDate(formData.hearingDate, 'hearingDate');
    if (dateError) errors.hearingDate = dateError;
  }

  if (!formData.hearingTime) {
    errors.hearingTime = 'Hearing time is required';
  }

  if (!formData.court) {
    errors.court = 'Court selection is required';
  }

  if (!formData.stage) {
    errors.stage = 'Stage selection is required';
  }

  // Next hearing date validation
  if (formData.nextHearingDate) {
    const nextDateError = validateNextHearingDate(
      formData.hearingDate, 
      formData.nextHearingDate
    );
    if (nextDateError) errors.nextHearingDate = nextDateError;
  }

  // File validation
  if (formData.orderFile) {
    const fileError = validateFile(formData.orderFile);
    if (fileError) errors.orderFile = fileError;
  }

  return errors;
};