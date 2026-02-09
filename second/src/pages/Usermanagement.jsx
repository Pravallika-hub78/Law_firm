import React, { useState } from 'react';
import Sidebar from '../components/Admin/Sidebar';
import Topbar from '../components/Admin/Topbar';
import UserTable from '../components/Admin/UserTable';
import UserModal from '../components/Admin/UserModal';
import { pageStyles } from '../styles/Admin/PageStyles';

export default function UserManagement() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Admin User',
      email: 'admin@lawfirm.com',
      role: 'Super Admin',
      status: 'Active'
    }
  ]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Super Admin',
    status: 'Active'
  });

  const openModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status
      });
    } else {
      setEditingUser(null);
      setFormData({
        name: '',
        email: '',
        role: 'Super Admin',
        status: 'Active'
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  const saveUser = () => {
    if (editingUser) {
      setUsers(users.map(u => 
        u.id === editingUser.id 
          ? { ...editingUser, ...formData }
          : u
      ));
    } else {
      setUsers([...users, {
        id: Date.now(),
        ...formData
      }]);
    }
    closeModal();
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div style={pageStyles.container}>
      <Sidebar activePage="users" />

      <div style={pageStyles.main}>
        <Topbar 
          title="Users" 
          actionButton={
            <button 
              style={{...pageStyles.btn, ...pageStyles.btnPrimary}} 
              onClick={() => openModal()}
            >
              + Add User
            </button>
          }
        />

        <main style={pageStyles.content}>
          <section style={pageStyles.card}>
            <h3></h3>
            <br />
            <UserTable users={users} onEdit={openModal} />
          </section>
        </main>
      </div>

      <UserModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={saveUser}
        formData={formData}
        onChange={handleInputChange}
        isEditing={!!editingUser}
      />
    </div>
  );
}