import { useState } from 'react';
import Sidebar from '../components/Billing/Sidebar';
import Topbar from '../components/Billing/Topbar';
import StatsCards from '../components/Billing/StatsCards';
import InvoiceTable from '../components/Billing/InvoiceTable';
import InvoiceModal from '../components/Billing/InvoiceModal';
import '../styles/Billing/card.css';

export default function BillingDashboard() {
  const [showModal, setShowModal] = useState(false);
  const [invoiceCount, setInvoiceCount] = useState(1025);
  const [invoices, setInvoices] = useState([
    {
      id: 'INV-1024',
      client: 'Rakesh Kumar',
      case: 'State vs Rakesh Kumar',
      amount: '45,000',
      status: 'paid'
    }
  ]);

  const [formData, setFormData] = useState({
    client: '',
    caseName: '',
    amount: '',
    status: 'paid'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const addInvoice = () => {
    if (!formData.client || !formData.caseName || !formData.amount) {
      alert('Please fill all fields');
      return;
    }

    const newInvoiceCount = invoiceCount + 1;
    setInvoiceCount(newInvoiceCount);

    const newInvoice = {
      id: `INV-${newInvoiceCount}`,
      client: formData.client,
      case: formData.caseName,
      amount: formData.amount,
      status: formData.status
    };

    setInvoices([newInvoice, ...invoices]);
    setFormData({ client: '', caseName: '', amount: '', status: 'paid' });
    setShowModal(false);
  };

  return (
    <div className="app-container">
      <Sidebar activePage="billing" />

      <div className="main">
        <Topbar 
          title="Billing Dashboard" 
          buttonText="Create Invoice"
          onButtonClick={() => setShowModal(true)}
        />

        <main className="content">
          <StatsCards />
          <InvoiceTable invoices={invoices} />
        </main>
      </div>

      {showModal && (
        <InvoiceModal
          formData={formData}
          onInputChange={handleInputChange}
          onClose={() => setShowModal(false)}
          onSubmit={addInvoice}
        />
      )}
    </div>
  );
}