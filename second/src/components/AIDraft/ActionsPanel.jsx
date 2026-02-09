import React from 'react';
import { Save, Check, Download } from 'lucide-react';
import { styles } from '../../styles/AIDraft/AiDrafting';

const ActionsPanel = ({
  status,
  setStatus,
  userRole,
  lastUpdated,
  draftContent,
  handleSaveDraft,
  handleMarkFinal,
  handleDownload,
  canMarkFinal,
}) => {
  return (
    <div style={styles.rightPanel}>
      <div style={styles.panelHeader}>
        <h2 style={styles.panelTitle}>Draft Details</h2>
      </div>

      <div style={styles.metadataSection}>
        <div style={styles.metadataItem}>
          <span style={styles.metadataLabel}>Status:</span>
          <select
            value={status}
            onChange={(e) => {
              if (e.target.value === 'Final' && !canMarkFinal) {
                alert('Only Partners and Super Admins can mark as Final');
                return;
              }
              if (userRole === 'Intern' && e.target.value !== 'Draft') {
                alert('Interns can only set status to Draft');
                return;
              }
              setStatus(e.target.value);
            }}
            style={styles.statusSelect}
          >
            <option value="Draft">Draft</option>
            <option value="In Review">In Review</option>
            <option value="Final" disabled={!canMarkFinal}>
              Final {!canMarkFinal ? '(Restricted)' : ''}
            </option>
          </select>
        </div>

        <div style={styles.metadataItem}>
          <span style={styles.metadataLabel}>Created By:</span>
          <span style={styles.metadataValue}>{userRole}</span>
        </div>

        <div style={styles.metadataItem}>
          <span style={styles.metadataLabel}>Last Updated:</span>
          <span style={styles.metadataValue}>{lastUpdated}</span>
        </div>
      </div>

      <div style={styles.actionsSection}>
        <h3 style={styles.actionsTitle}>Actions</h3>
        
        <button
          onClick={handleSaveDraft}
          style={styles.actionButton}
          disabled={!draftContent}
        >
          <Save size={18} />
          Save Draft
        </button>

        <button
          onClick={handleMarkFinal}
          style={{
            ...styles.actionButton,
            ...styles.finalButton,
            ...((!canMarkFinal || !draftContent) ? styles.disabledButton : {})
          }}
          disabled={!canMarkFinal || !draftContent}
        >
          <Check size={18} />
          Mark as Final
        </button>

        <div style={styles.downloadSection}>
          <h4 style={styles.downloadTitle}>Download As:</h4>
          <button
            onClick={() => handleDownload('DOCX')}
            style={styles.downloadButton}
            disabled={!draftContent}
          >
            <Download size={16} />
            DOCX
          </button>
          <button
            onClick={() => handleDownload('PDF')}
            style={styles.downloadButton}
            disabled={!draftContent}
          >
            <Download size={16} />
            PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default ActionsPanel;