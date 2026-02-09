// Draft Content Generator Utility

export const generateDraftContent = ({
  draftType,
  selectedCase,
  factsSummary,
  issues,
  reliefSought,
  prompt,
}) => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const defaultFacts = 'The following facts are relevant to this matter and establish the foundation for the relief sought...';
  const defaultIssues = '1. Whether the defendant is liable under the applicable legal provisions\n2. Whether damages should be awarded and in what quantum\n3. Whether any interim relief is warranted';
  const defaultRelief = 'The plaintiff respectfully seeks the following relief from this Honorable Court...';

  const draftTemplate = `
[DRAFT ${draftType.toUpperCase()}]

IN THE HIGH COURT OF JUSTICE
${selectedCase}

BETWEEN:
[Plaintiff Name]
                                                                    ...Plaintiff/Petitioner
- and -

[Defendant Name]
                                                                    ...Defendant/Respondent

${draftType.toUpperCase()}

TO,
The Honorable Chief Justice and
The Companion Judges of the High Court

The humble ${draftType.toLowerCase()} of the Petitioner/Plaintiff above named most respectfully showeth:

1. PARTIES TO THE PROCEEDINGS

1.1 The Plaintiff/Petitioner is [describe party details].

1.2 The Defendant/Respondent is [describe party details].

2. FACTS AND CIRCUMSTANCES

${factsSummary || defaultFacts}

2.1 [Detailed chronological facts to be added based on case specifics]

2.2 The present ${draftType.toLowerCase()} is being filed to seek appropriate relief from this Honorable Court.

3. ISSUES FOR DETERMINATION

The following issues arise for consideration before this Honorable Court:

${issues || defaultIssues}

4. LEGAL ARGUMENTS AND SUBMISSIONS

4.1 JURISDICTION

This Honorable Court has the requisite jurisdiction to entertain and adjudicate upon the present ${draftType.toLowerCase()} under [relevant statutory provisions].

4.2 CAUSE OF ACTION

The cause of action for the present ${draftType.toLowerCase()} arose on [date/circumstances] when [describe cause of action].

4.3 LEGAL PROVISIONS

The present case is governed by the following legal provisions:
- [Relevant statutory provisions]
- [Applicable case law and precedents]

4.4 MERITS OF THE CASE

Based on the facts and circumstances enumerated above, it is humbly submitted that:

a) [First argument based on facts and law]

b) [Second argument with legal backing]

c) [Third argument addressing counterpoints]

${prompt ? `\n4.5 ADDITIONAL CONSIDERATIONS\n\n${prompt}\n` : ''}

5. RELIEF SOUGHT

${reliefSought || defaultRelief}

In light of the facts and circumstances stated hereinabove, it is most respectfully prayed that this Honorable Court may be pleased to:

a) [Primary relief sought]

b) [Alternative or additional relief]

c) Grant any other relief that this Honorable Court deems fit and proper in the facts and circumstances of the case.

d) Award costs of this ${draftType.toLowerCase()} to the Plaintiff/Petitioner.

6. PRAYER

It is therefore most respectfully prayed that this Honorable Court may be graciously pleased to grant the relief as prayed for hereinabove in the interest of justice, equity and good conscience.

AND FOR THIS ACT OF KINDNESS, THE PETITIONER/PLAINTIFF SHALL DUTY BOUND FOREVER PRAY.


VERIFICATION

I, [Name], the Petitioner/Plaintiff above named, do hereby solemnly affirm and declare that the contents of the above ${draftType.toLowerCase()} are true to the best of my knowledge and belief, that no part of it is false and that nothing material has been concealed therefrom.

Verified at [Place] on this [Day] day of [Month], [Year].


                                                                    _________________________
                                                                    [Name]
                                                                    Petitioner/Plaintiff


DRAWN BY:                                           FILED BY:
[Counsel Name]                                      [Counsel Name]
[Enrollment No.]                                    [Enrollment No.]
Advocate                                            Advocate for Petitioner/Plaintiff

Date: ${currentDate}
Place: [City]
  `.trim();

  return draftTemplate;
};

// Additional utility function for formatting dates
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

// Function to validate required fields
export const validateDraftInputs = (selectedCase, draftType) => {
  const errors = [];
  
  if (!selectedCase) {
    errors.push('Please select a case');
  }
  
  if (!draftType) {
    errors.push('Please select a draft type');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Function to check user permissions
export const canUserMarkFinal = (userRole) => {
  return userRole === 'Partner' || userRole === 'Super Admin';
};

export const canUserSetStatus = (userRole, newStatus) => {
  if (userRole === 'Intern' && newStatus !== 'Draft') {
    return false;
  }
  
  if (newStatus === 'Final' && !canUserMarkFinal(userRole)) {
    return false;
  }
  
  return true;
};