export default function InvoiceTable({ invoices }) {
  const getStatusClass = (status) => {
    const classes = {
      paid: 'paid',
      pending: 'pending',
      overdue: 'overdue'
    };
    return classes[status] || 'pending';
  };

  return (
    <div className="card">
      <h3>Recent Invoices</h3>

      <table>
        <thead>
          <tr>
            <th>Invoice #</th>
            <th>Client</th>
            <th>Case</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((invoice) => (
            <tr key={invoice.id}>
              <td style={{ color: '#facc15' }}>{invoice.id}</td>
              <td>{invoice.client}</td>
              <td>{invoice.case}</td>
              <td>₹{invoice.amount}</td>
              <td>
                <span className={`status ${getStatusClass(invoice.status)}`}>
                  {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}