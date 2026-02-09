import React, { useState } from 'react';
import Sidebar from '../components/Clients/Sidebar';
import TopBar from '../components/Clients/Topbar';
import ClientList from '../components/Clients/ClientList';
import ClientDetail from '../components/Clients/ClientDetail';
import ClientModal from '../components/Clients/ClientModal';
import { pageContainerStyle, mainContentStyle } from '../styles/Clients/CommonStyles';

export default function ClientsPage() {
  const [clients, setClients] = useState([
    {
      id: 1,
      name: 'Rakesh Kumar',
      type: 'Individual',
      phone: '+91 98XXXX321',
      email: 'rakesh@email.com',
      totalCases: 3
    }
  ]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showClientDetail, setShowClientDetail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Individual',
    phone: '',
    email: ''
  });

  const openClientForm = () => {
    setFormData({ name: '', type: 'Individual', phone: '', email: '' });
    setIsModalOpen(true);
  };

  const closeClientForm = () => {
    setIsModalOpen(false);
  };

  const saveClient = () => {
    if (formData.name && formData.phone && formData.email) {
      const newClient = {
        id: clients.length + 1,
        name: formData.name,
        type: formData.type,
        phone: formData.phone,
        email: formData.email,
        totalCases: 0
      };
      setClients([...clients, newClient]);
      closeClientForm();
    }
  };

  const openClient = () => {
    setShowClientDetail(true);
  };

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div style={pageContainerStyle}>
      <Sidebar activePage="clients" />
      
      <div style={mainContentStyle}>
        <TopBar 
          title="Clients" 
          buttonText="New Client"
          onButtonClick={openClientForm}
        />

        <main style={{ padding: '24px' }}>
          <ClientList 
            clients={clients} 
            onClientClick={openClient} 
          />

          {showClientDetail && <ClientDetail />}
        </main>
      </div>

      <ClientModal
        isOpen={isModalOpen}
        formData={formData}
        onClose={closeClientForm}
        onSave={saveClient}
        onChange={handleFormChange}
      />

      <a href="1dashboard.html" style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        backgroundColor: '#007bff',
        color: 'white',
        padding: '10px 16px',
        textDecoration: 'none',
        borderRadius: '6px'
      }}>
        Back
      </a>
    </div>
  );
}