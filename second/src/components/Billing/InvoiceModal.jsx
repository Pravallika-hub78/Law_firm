export default function InvoiceModal({ formData, onInputChange, onClose, onSubmit }) {
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Create Invoice</h3>

        <input
          name="client"
          value={formData.client}
          onChange={onInputChange}
          placeholder="Client Name"
        />
        <input
          name="caseName"
          value={formData.caseName}
          onChange={onInputChange}
          placeholder="Case Name"
        />
        <input
          name="amount"
          value={formData.amount}
          onChange={onInputChange}
          placeholder="Amount"
        />
        <select
          name="status"
          value={formData.status}
          onChange={onInputChange}
        >
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="overdue">Overdue</option>
        </select>

        <div className="modal-actions">
          <button className="btn" onClick={onClose}>
            Cancel
          </button>
          <button className="btn" onClick={onSubmit}>
            Create
          </button>
        </div>
      </div>
    </div>
  );
}