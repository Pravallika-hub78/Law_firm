// data/caseData.js

export const caseInfo = {
  caseNumber: '1024',
  title: 'State vs Rakesh Kumar',
  filedDate: '15 Jan 2025',
  caseType: 'Criminal - Section 302 IPC',
  filingDate: '15 Jan 2025',
  court: 'District Court, Delhi',
  judge: 'Justice Mehra',
  status: 'Active',
  defendant: 'Rakesh Kumar',
  prosecution: 'State of Delhi',
  defenseCounsel: 'Adv. Sharma & Associates',
  publicProsecutor: 'Adv. Verma',
  description: 'Criminal case filed against Rakesh Kumar under Section 302 IPC (Murder). The incident occurred on January 8, 2025, in South Delhi. The defendant is accused of causing the death of Vijay Malhotra during an altercation. Defense strategy focuses on self-defense claims and questioning the credibility of prosecution witnesses. CCTV evidence and forensic reports are key elements in this case.'
};

export const stats = {
  hearings: 12,
  documents: 8,
  evidence: 5,
  progress: 65
};

export const hearings = [
  { 
    id: 1, 
    date: '2025-02-05', 
    time: '10:00 AM', 
    type: 'Pre-Trial Conference', 
    court: 'District Court, Delhi', 
    judge: 'Justice Mehra', 
    status: 'Scheduled' 
  },
  { 
    id: 2, 
    date: '2025-02-18', 
    time: '02:30 PM', 
    type: 'Evidence Hearing', 
    court: 'District Court, Delhi', 
    judge: 'Justice Mehra', 
    status: 'Scheduled' 
  },
  { 
    id: 3, 
    date: '2025-01-22', 
    time: '11:00 AM', 
    type: 'Bail Application', 
    court: 'District Court, Delhi', 
    judge: 'Justice Singh', 
    status: 'Completed' 
  },
  { 
    id: 4, 
    date: '2025-01-10', 
    time: '09:30 AM', 
    type: 'Case Filing', 
    court: 'District Court, Delhi', 
    judge: 'Justice Mehra', 
    status: 'Completed' 
  },
];

export const documents = [
  { 
    id: 1, 
    name: 'Charge Sheet', 
    type: 'Legal Document', 
    date: '2025-01-15', 
    size: '2.4 MB', 
    status: 'Verified' 
  },
  { 
    id: 2, 
    name: 'FIR Copy', 
    type: 'Police Report', 
    date: '2025-01-10', 
    size: '1.8 MB', 
    status: 'Verified' 
  },
  { 
    id: 3, 
    name: 'Witness Statement - Ram Singh', 
    type: 'Statement', 
    date: '2025-01-18', 
    size: '856 KB', 
    status: 'Pending Review' 
  },
  { 
    id: 4, 
    name: 'Medical Report', 
    type: 'Evidence', 
    date: '2025-01-12', 
    size: '3.2 MB', 
    status: 'Verified' 
  },
  { 
    id: 5, 
    name: 'CCTV Footage Analysis', 
    type: 'Technical Report', 
    date: '2025-01-20', 
    size: '5.6 MB', 
    status: 'Verified' 
  },
];

export const evidence = [
  { 
    id: 1, 
    type: 'Physical', 
    item: 'Weapon (Knife)', 
    location: 'Evidence Locker A-23', 
    collected: '2025-01-10', 
    chain: 'Maintained' 
  },
  { 
    id: 2, 
    type: 'Digital', 
    item: 'CCTV Footage', 
    location: 'Digital Archive', 
    collected: '2025-01-11', 
    chain: 'Maintained' 
  },
  { 
    id: 3, 
    type: 'Document', 
    item: 'Phone Records', 
    location: 'File Cabinet B-12', 
    collected: '2025-01-12', 
    chain: 'Maintained' 
  },
  { 
    id: 4, 
    type: 'Physical', 
    item: 'Clothing Evidence', 
    location: 'Evidence Locker A-24', 
    collected: '2025-01-10', 
    chain: 'Maintained' 
  },
];

export const tasks = [
  { 
    id: 1, 
    task: 'File bail application response', 
    due: '2025-02-02', 
    assignee: 'Adv. Sharma', 
    priority: 'High', 
    status: 'In Progress' 
  },
  { 
    id: 2, 
    task: 'Review witness statements', 
    due: '2025-02-01', 
    assignee: 'Adv. Patel', 
    priority: 'High', 
    status: 'Pending' 
  },
  { 
    id: 3, 
    task: 'Prepare cross-examination questions', 
    due: '2025-02-10', 
    assignee: 'Adv. Sharma', 
    priority: 'Medium', 
    status: 'Pending' 
  },
  { 
    id: 4, 
    task: 'Submit evidence list to court', 
    due: '2025-02-15', 
    assignee: 'Adv. Kumar', 
    priority: 'Medium', 
    status: 'Pending' 
  },
];

export const drafts = [
  { 
    id: 1, 
    title: 'Bail Opposition Brief', 
    type: 'Brief', 
    lastEdited: '2025-01-27', 
    editor: 'Adv. Sharma', 
    status: 'In Review' 
  },
  { 
    id: 2, 
    title: 'Witness Examination Outline', 
    type: 'Outline', 
    lastEdited: '2025-01-26', 
    editor: 'Adv. Patel', 
    status: 'Draft' 
  },
  { 
    id: 3, 
    title: 'Motion to Suppress Evidence', 
    type: 'Motion', 
    lastEdited: '2025-01-25', 
    editor: 'Adv. Kumar', 
    status: 'Draft' 
  },
];

export const billing = [
  { 
    id: 1, 
    date: '2025-01-15', 
    description: 'Initial consultation and case review', 
    hours: 3.5, 
    rate: 5000, 
    amount: 17500 
  },
  { 
    id: 2, 
    date: '2025-01-18', 
    description: 'Court appearance - Bail hearing', 
    hours: 2.0, 
    rate: 5000, 
    amount: 10000 
  },
  { 
    id: 3, 
    date: '2025-01-22', 
    description: 'Document preparation and filing', 
    hours: 4.0, 
    rate: 5000, 
    amount: 20000 
  },
  { 
    id: 4, 
    date: '2025-01-25', 
    description: 'Witness interview and statement recording', 
    hours: 2.5, 
    rate: 5000, 
    amount: 12500 
  },
];

export const notes = [
  { 
    id: 1, 
    date: '2025-01-27', 
    author: 'Adv. Sharma', 
    note: 'Discussed case strategy with client. Client agrees to proceed with self-defense argument. Need to strengthen alibi witnesses.' 
  },
  { 
    id: 2, 
    date: '2025-01-24', 
    author: 'Adv. Patel', 
    note: 'Reviewed CCTV footage. Timestamp discrepancy noted - may be crucial for defense. Technical expert consultation recommended.' 
  },
  { 
    id: 3, 
    date: '2025-01-20', 
    author: 'Adv. Kumar', 
    note: 'Prosecution witness seems unreliable. Background check reveals prior criminal record. Can be used during cross-examination.' 
  },
];