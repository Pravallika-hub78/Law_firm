// Mock data for AI Drafting Workspace

export const mockCases = [
  { id: 1, name: 'Case 001 - State vs. John Doe' },
  { id: 2, name: 'Case 002 - ABC Corp vs. XYZ Ltd' },
  { id: 3, name: 'Case 003 - Estate of Smith' },
  { id: 4, name: 'Case 004 - Johnson v. Medical Center' },
  { id: 5, name: 'Case 005 - Property Dispute - Brown Family' },
];

export const mockDraftTypes = [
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
];

export const mockNotifications = [
  'New document uploaded to Case 001',
  'Hearing scheduled for Case 002',
  'Draft approved for Case 003',
];

export const userRoles = {
  SUPER_ADMIN: 'Super Admin',
  PARTNER: 'Partner',
  ASSOCIATE: 'Associate',
  INTERN: 'Intern',
  ADMIN: 'Admin',
  CLERK: 'Clerk',
  FINANCE: 'Finance',
};

export const draftStatuses = {
  DRAFT: 'Draft',
  IN_REVIEW: 'In Review',
  FINAL: 'Final',
};