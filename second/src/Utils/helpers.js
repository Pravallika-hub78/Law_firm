/**
 * Utility functions for LawFirm CMS
 */

/**
 * Format date to readable string
 * @param {Date} date - Date object
 * @returns {string} Formatted date string (e.g., "10 Jan 2026")
 */
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

/**
 * Get file extension from filename
 * @param {string} filename - Name of the file
 * @returns {string} File extension
 */
export const getFileExtension = (filename) => {
  return filename.slice(((filename.lastIndexOf(".") - 1) >>> 0) + 2);
};

/**
 * Check if file is a PDF
 * @param {string} filename - Name of the file
 * @returns {boolean} True if PDF
 */
export const isPDF = (filename) => {
  return getFileExtension(filename).toLowerCase() === 'pdf';
};

/**
 * Check if file is an image
 * @param {string} filename - Name of the file
 * @returns {boolean} True if image
 */
export const isImage = (filename) => {
  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'];
  return imageExtensions.includes(getFileExtension(filename).toLowerCase());
};

/**
 * Filter documents based on search criteria
 * @param {Array} docs - Array of documents
 * @param {Object} filters - Filter object
 * @returns {Array} Filtered documents
 */
export const filterDocuments = (docs, filters) => {
  return docs.filter(doc => {
    const matchesSearch = filters.search === '' || 
      doc.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      doc.case.toLowerCase().includes(filters.search.toLowerCase());
    
    const matchesCase = filters.case === 'All Cases' || 
      doc.case === filters.case;
    
    const matchesType = filters.type === 'All Types' || 
      doc.type === filters.type;
    
    const matchesUploader = filters.uploadedBy === 'Uploaded By' || 
      doc.by === filters.uploadedBy;
    
    return matchesSearch && matchesCase && matchesType && matchesUploader;
  });
};

/**
 * Validate document form data
 * @param {Object} formData - Form data object
 * @returns {Object} Validation result { isValid, errors }
 */
export const validateDocumentForm = (formData) => {
  const errors = {};
  
  if (!formData.name || formData.name.trim() === '') {
    errors.name = 'Document name is required';
  }
  
  if (!formData.case || formData.case.trim() === '') {
    errors.case = 'Case name is required';
  }
  
  if (!formData.by || formData.by.trim() === '') {
    errors.by = 'Uploader name is required';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Generate unique ID
 * @returns {string} Unique ID
 */
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};