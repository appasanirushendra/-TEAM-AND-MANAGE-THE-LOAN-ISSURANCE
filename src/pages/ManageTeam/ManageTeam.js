import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import TeamTable from '../../components/TeamTable/TeamTable';
import Modal from '../../components/Modal/Modal';
import './ManageTeam.css';

const ManageTeam = () => {
  const menuItems = [
    { name: 'Dashboard', path: '/admin-dashboard' },
    { name: 'Loan Applications', path: '/admin-dashboard' },
    { name: 'Manage Team', path: '/manage-team' },
    { name: 'Loan Programs', path: '#' },
  ];

  const [teamMembers, setTeamMembers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentMember, setCurrentMember] = useState(null);
  const [formData, setFormData] = useState({ name: '', role: '', phone: '', email: '' });

  useEffect(() => {
    const storedMembers = JSON.parse(localStorage.getItem('teamMembers')) || [
      { id: 1, name: 'John Doe', role: 'Evaluator', phone: '123-456-7890', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', role: 'Manager', phone: '098-765-4321', email: 'jane@example.com' },
    ];
    setTeamMembers(storedMembers);
  }, []);

  useEffect(() => {
    localStorage.setItem('teamMembers', JSON.stringify(teamMembers));
  }, [teamMembers]);

  const handleOpenModal = (member = null) => {
    setCurrentMember(member);
    setFormData(member || { name: '', role: '', phone: '', email: '' });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentMember(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentMember) {
      setTeamMembers(teamMembers.map(m => m.id === currentMember.id ? { ...m, ...formData } : m));
    } else {
      setTeamMembers([...teamMembers, { ...formData, id: Date.now() }]);
    }
    handleCloseModal();
  };

  const handleRemove = (id) => {
    if (window.confirm('Are you sure you want to remove this member?')) {
      setTeamMembers(teamMembers.filter(m => m.id !== id));
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar menuItems={menuItems} />
      <div className="dashboard-content">
        <Navbar />
        <main className="dashboard-main">
          <h2>Manage Evaluation Team</h2>
          <button className="add-member-btn" onClick={() => handleOpenModal()}>Add Team Member</button>
          <TeamTable members={teamMembers} onEdit={handleOpenModal} onRemove={handleRemove} />
        </main>
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <h2>{currentMember ? 'Edit' : 'Add'} Team Member</h2>
        <form onSubmit={handleSubmit} className="team-form">
          <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Role</label>
            <input type="text" name="role" value={formData.role} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <button type="submit" className="submit-btn">{currentMember ? 'Update' : 'Save'}</button>
        </form>
      </Modal>
    </div>
  );
};

export default ManageTeam;
