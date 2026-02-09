import React from 'react';
import { Plus, X } from 'lucide-react';
import { formStyles } from '../../styles/formStyles';
import { sampleData } from '../../data/sampleData';

export default function PartyInformationSection({
  formData,
  handleInputChange,
  handleOpponentChange,
  addOpponentField,
  removeOpponentField,
  setShowClientModal
}) {
  return (
    <div style={formStyles.section}>
      <h2 style={formStyles.sectionTitle}>Party Information</h2>
      <div style={formStyles.formGrid}>
        
        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Client *</label>
          <div style={formStyles.clientRow}>
            <select
              name="client"
              value={formData.client}
              onChange={handleInputChange}
              style={{...formStyles.select, flex: 1}}
              required
            >
              <option value="">Select client</option>
              {sampleData.clients.map((client, i) => (
                <option key={i} value={client}>{client}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setShowClientModal(true)}
              style={formStyles.addButton}
            >
              <Plus size={16} />
              Add New Client
            </button>
          </div>
        </div>

        <div style={{...formStyles.formGroup, gridColumn: '1 / -1'}}>
          <label style={formStyles.label}>Opponent Name(s) *</label>
          {formData.opponentNames.map((opponent, index) => (
            <div key={index} style={formStyles.opponentRow}>
              <input
                type="text"
                value={opponent}
                onChange={(e) => handleOpponentChange(index, e.target.value)}
                style={{...formStyles.input, flex: 1}}
                placeholder={`Opponent ${index + 1}`}
                required
              />
              {formData.opponentNames.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeOpponentField(index)}
                  style={formStyles.removeButton}
                >
                  <X size={16} />
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addOpponentField}
            style={formStyles.addSmallButton}
          >
            <Plus size={14} />
            Add Another Opponent
          </button>
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Opponent Advocate (Optional)</label>
          <input
            type="text"
            name="opponentAdvocate"
            value={formData.opponentAdvocate}
            onChange={handleInputChange}
            style={formStyles.input}
            placeholder="Enter opponent's advocate name"
          />
        </div>

      </div>
    </div>
  );
}