import React from 'react';
import { Wand2, AlertCircle } from 'lucide-react';
import { styles } from '../../styles/AIDraft/AiDrafting';

const DraftEditor = ({
  prompt,
  setPrompt,
  draftContent,
  setDraftContent,
  handleGenerateDraft,
  isGenerating,
  selectedCase,
  draftType,
}) => {
  return (
    <div style={styles.centerPanel}>
      <div style={styles.panelHeader}>
        <h2 style={styles.panelTitle}>Generate & Edit Draft</h2>
      </div>

      <div style={styles.promptSection}>
        <label style={styles.label}>AI Prompt (Optional)</label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={styles.promptBox}
          rows="3"
          placeholder="Explain what you want the AI to draft (e.g., 'Include precedents from Smith v. Jones', 'Focus on negligence arguments')..."
        />
        
        <button
          onClick={handleGenerateDraft}
          style={styles.generateButton}
          disabled={isGenerating || !selectedCase || !draftType}
        >
          {isGenerating ? (
            <>
              <div style={styles.spinner}></div>
              Generating...
            </>
          ) : (
            <>
              <Wand2 size={18} />
              Generate Draft
            </>
          )}
        </button>

        {!selectedCase || !draftType ? (
          <div style={styles.warningBox}>
            <AlertCircle size={16} />
            <span>Please select a case and draft type to generate</span>
          </div>
        ) : null}
      </div>

      <div style={styles.editorSection}>
        <label style={styles.label}>Draft Content</label>
        <textarea
          value={draftContent}
          onChange={(e) => setDraftContent(e.target.value)}
          style={styles.editor}
          placeholder="Generated draft will appear here. You can edit it manually..."
        />
      </div>
    </div>
  );
};

export default DraftEditor;