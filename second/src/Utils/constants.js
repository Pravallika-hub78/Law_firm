/**
 * Constants for LawFirm CMS
 */

// Document types
export const DOCUMENT_TYPES = {
  ORDER: 'Order',
  PETITION: 'Petition',
  EVIDENCE: 'Evidence',
  BRIEF: 'Brief',
  MOTION: 'Motion',
  AFFIDAVIT: 'Affidavit'
};

// User roles
export const USER_ROLES = {
  ADMIN: 'Admin',
  ASSOCIATE: 'Associate',
  PARTNER: 'Partner',
  PARALEGAL: 'Paralegal'
};

// Filter options
export const FILTER_OPTIONS = {
  CASES: ['All Cases'],
  TYPES: ['All Types', ...Object.values(DOCUMENT_TYPES)],
  UPLOADERS: ['Uploaded By', ...Object.values(USER_ROLES)]
};

// File size limit (in bytes)
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

// Allowed file extensions
export const ALLOWED_EXTENSIONS = [
  'pdf', 'doc', 'docx', 'txt', 
  'jpg', 'jpeg', 'png', 'gif'
];

// Navigation items
export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', path: '/dashboard' },
  { id: 'cases', label: 'Cases', path: '/cases' },
  { id: 'documents', label: 'Documents', path: '/documents' }
];

// Date format
export const DATE_FORMAT = {
  locale: 'en-GB',
  options: {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }
};

// Application Constants

// User Roles
export const USER__ROLES = {
  SUPER_ADMIN: 'Super Admin',
  PARTNER: 'Partner',
  ASSOCIATE: 'Associate',
  INTERN: 'Intern',
  ADMIN: 'Admin',
  CLERK: 'Clerk',
  FINANCE: 'Finance',
};

// Draft Statuses
export const DRAFT_STATUS = {
  DRAFT: 'Draft',
  IN_REVIEW: 'In Review',
  FINAL: 'Final',
};

// Role Permissions
export const ROLE_PERMISSIONS = {
  [USER_ROLES.SUPER_ADMIN]: {
    canAccessDrafting: true,
    canGenerate: true,
    canEdit: true,
    canMarkFinal: true,
    canDownload: true,
    canDelete: true,
  },
  [USER_ROLES.PARTNER]: {
    canAccessDrafting: true,
    canGenerate: true,
    canEdit: true,
    canMarkFinal: true,
    canDownload: true,
    canDelete: false,
  },
  [USER_ROLES.ASSOCIATE]: {
    canAccessDrafting: true,
    canGenerate: true,
    canEdit: true,
    canMarkFinal: false,
    canDownload: true,
    canDelete: false,
  },
  [USER_ROLES.INTERN]: {
    canAccessDrafting: true,
    canGenerate: true,
    canEdit: true,
    canMarkFinal: false,
    canDownload: true,
    canDelete: false,
  },
  [USER_ROLES.ADMIN]: {
    canAccessDrafting: false,
    canGenerate: false,
    canEdit: false,
    canMarkFinal: false,
    canDownload: false,
    canDelete: false,
  },
  [USER_ROLES.CLERK]: {
    canAccessDrafting: false,
    canGenerate: false,
    canEdit: false,
    canMarkFinal: false,
    canDownload: false,
    canDelete: false,
  },
  [USER_ROLES.FINANCE]: {
    canAccessDrafting: false,
    canGenerate: false,
    canEdit: false,
    canMarkFinal: false,
    canDownload: false,
    canDelete: false,
  },
};

// Draft Types
export const DRAFT_TYPES = [
  'Petition',
  'Reply',
  'Affidavit',
  'Written Submissions',
  'Legal Notice',
  'Counter-Claim',
  'Appeal',
  'Application',
  'Rejoinder',
  'Motion',
  'Writ Petition',
  'Special Leave Petition',
  'Bail Application',
  'Vakalatnama',
];

// File Export Formats
export const EXPORT_FORMATS = {
  DOCX: 'docx',
  PDF: 'pdf',
  TXT: 'txt',
};

// AI Generation Settings
export const AI_SETTINGS = {
  TIMEOUT: 30000, // 30 seconds
  MAX_RETRIES: 3,
  MOCK_DELAY: 2000, // 2 seconds for mock generation
};

// Validation Messages
export const VALIDATION_MESSAGES = {
  CASE_REQUIRED: 'Please select a case',
  DRAFT_TYPE_REQUIRED: 'Please select a draft type',
  NO_CONTENT: 'No content to save',
  INTERN_FINAL_RESTRICTION: 'Interns cannot mark drafts as Final',
  PARTNER_ONLY_FINAL: 'Only Partners and Super Admins can mark as Final',
  INTERN_STATUS_RESTRICTION: 'Interns can only set status to Draft',
  SAVE_SUCCESS: 'Draft saved successfully!',
  MARK_FINAL_SUCCESS: 'Draft marked as Final',
  AI_ERROR: 'AI service unavailable. Please try again.',
};

// API Endpoints (for future integration)
export const API_ENDPOINTS = {
  GENERATE_DRAFT: '/api/drafts/generate',
  SAVE_DRAFT: '/api/drafts/save',
  GET_CASES: '/api/cases',
  GET_DRAFT: '/api/drafts/:id',
  UPDATE_DRAFT: '/api/drafts/:id',
  DELETE_DRAFT: '/api/drafts/:id',
  EXPORT_DRAFT: '/api/drafts/:id/export',
};

// UI Constants
export const UI_CONSTANTS = {
  TOPBAR_HEIGHT: '60px',
  PANEL_GAP: '20px',
  LEFT_PANEL_WIDTH: '300px',
  RIGHT_PANEL_WIDTH: '320px',
  ANIMATION_DURATION: '0.2s',
};

// Color Palette
export const COLORS = {
  PRIMARY: '#facc15',
  PRIMARY_DARK: '#fcd34d',
  BACKGROUND: '#0f172a',
  PANEL: '#1e293b',
  BORDER: '#334155',
  TEXT: '#f8fafc',
  TEXT_SECONDARY: '#cbd5e1',
  TEXT_MUTED: '#94a3b8',
  SUCCESS: '#16a34a',
  SUCCESS_DARK: '#15803d',
  ERROR: '#ef4444',
  WARNING: '#fbbf24',
  WARNING_BG: '#422006',
  WARNING_BORDER: '#78350f',
};