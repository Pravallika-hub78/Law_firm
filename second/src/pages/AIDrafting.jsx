import React, { useState } from 'react';
import Topbar from '../components/AIDraft/Topbar';
import PageHeader from '../components/AIDraft/PageHeader';
import ContextPanel from '../components/AIDraft/ContextPanel';
import DraftEditor from '../components/AIDraft/DraftEditor';
import ActionsPanel from '../components/AIDraft/ActionsPanel';
import { styles } from '../styles/AIDraft/AiDrafting';
import { mockCases, mockDraftTypes, mockNotifications } from '../Utils/Mockdata';
import { generateDraftContent } from '../Utils/draftGenerator';
import "../styles/AIDraft/global.css";

const AIDrafting = () => {
  const [selectedCase, setSelectedCase] = useState('');
  const [draftType, setDraftType] = useState('');
  const [factsSummary, setFactsSummary] = useState('');
  const [issues, setIssues] = useState('');
  const [reliefSought, setReliefSought] = useState('');
  const [prompt, setPrompt] = useState('');
  const [draftContent, setDraftContent] = useState('');
  const [status, setStatus] = useState('Draft');
  const [isGenerating, setIsGenerating] = useState(false);
  const [userRole, setUserRole] = useState('Associate');
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleString());

  const handleGenerateDraft = async () => {
    if (!selectedCase || !draftType) {
      alert('Please select a case and draft type');
      return;
    }

    setIsGenerating(true);

    setTimeout(() => {
      const generatedDraft = generateDraftContent({
        draftType,
        selectedCase,
        factsSummary,
        issues,
        reliefSought,
        prompt,
      });

      setDraftContent(generatedDraft);
      setLastUpdated(new Date().toLocaleString());
      setIsGenerating(false);
    }, 2000);
  };

  const handleSaveDraft = () => {
    alert('Draft saved successfully!');
    setLastUpdated(new Date().toLocaleString());
  };

  const handleMarkFinal = () => {
    if (userRole === 'Intern') {
      alert('Interns cannot mark drafts as Final');
      return;
    }
    if (userRole === 'Partner' || userRole === 'Super Admin') {
      setStatus('Final');
      alert('Draft marked as Final');
    }
  };

  const handleDownload = (format) => {
    alert(`Downloading draft as ${format}...`);
  };

  const canMarkFinal = userRole === 'Partner' || userRole === 'Super Admin';

  return (
    <div style={styles.container}>
      <Topbar notifications={mockNotifications} />

      <div style={styles.pageContent}>
        <PageHeader userRole={userRole} />

        <div style={styles.mainContent}>
          <ContextPanel
            cases={mockCases}
            selectedCase={selectedCase}
            setSelectedCase={setSelectedCase}
            draftTypes={mockDraftTypes}
            draftType={draftType}
            setDraftType={setDraftType}
            factsSummary={factsSummary}
            setFactsSummary={setFactsSummary}
            issues={issues}
            setIssues={setIssues}
            reliefSought={reliefSought}
            setReliefSought={setReliefSought}
          />

          <DraftEditor
            prompt={prompt}
            setPrompt={setPrompt}
            draftContent={draftContent}
            setDraftContent={setDraftContent}
            handleGenerateDraft={handleGenerateDraft}
            isGenerating={isGenerating}
            selectedCase={selectedCase}
            draftType={draftType}
          />

          <ActionsPanel
            status={status}
            setStatus={setStatus}
            userRole={userRole}
            lastUpdated={lastUpdated}
            draftContent={draftContent}
            handleSaveDraft={handleSaveDraft}
            handleMarkFinal={handleMarkFinal}
            handleDownload={handleDownload}
            canMarkFinal={canMarkFinal}
          />
        </div>
      </div>
    </div>
  );
};

export default AIDrafting;































































































































































































































































































































































































































































































































