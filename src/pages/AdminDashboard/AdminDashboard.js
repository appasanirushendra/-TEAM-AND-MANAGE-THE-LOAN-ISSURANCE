import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const menuItems = [
    { name: 'Dashboard', path: '/admin-dashboard' },
    { name: 'Loan Applications', path: '/admin-dashboard' },
    { name: 'Manage Team', path: '/manage-team' },
    { name: 'Loan Programs', path: '#' },
  ];

  const [applications, setApplications] = useState([
    { id: 'APP001', studentName: 'Alice', amount: '₹1,00,000', purpose: 'College Fees', status: 'Pending' },
    { id: 'APP002', studentName: 'Bob', amount: '₹50,000', purpose: 'Laptop Purchase', status: 'Pending' },
    { id: 'APP003', studentName: 'Charlie', amount: '₹75,000', purpose: 'Hostel Fees', status: 'Approved' },
    { id: 'APP004', studentName: 'David', amount: '₹25,000', purpose: 'Book Purchase', status: 'Rejected' },
  ]);

  const handleStatusUpdate = (id, newStatus) => {
    setApplications(applications.map(app => app.id === id ? { ...app, status: newStatus } : app));
  };

  const stats = {
    total: applications.length,
    pending: applications.filter(a => a.status === 'Pending').length,
    approved: applications.filter(a => a.status === 'Approved').length,
    rejected: applications.filter(a => a.status === 'Rejected').length,
  };

  return (
    <div className="dashboard-layout">
      <Sidebar menuItems={menuItems} />
      <div className="dashboard-content">
        <Navbar />
        <main className="dashboard-main">
          <h2>Admin Dashboard</h2>
          <div className="stats-cards-container">
            <div className="stat-card"><h3>{stats.total}</h3><p>Total Applications</p></div>
            <div className="stat-card"><h3>{stats.pending}</h3><p>Pending</p></div>
            <div className="stat-card"><h3>{stats.approved}</h3><p>Approved</p></div>
            <div className="stat-card"><h3>{stats.rejected}</h3><p>Rejected</p></div>
          </div>

          <h2 className="section-title">All Loan Applications</h2>
          <table className="admin-applications-table">
            <thead>
              <tr>
                <th>App ID</th>
                <th>Student Name</th>
                <th>Amount</th>
                <th>Purpose</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map(app => (
                <tr key={app.id}>
                  <td>{app.id}</td>
                  <td>{app.studentName}</td>
                  <td>{app.amount}</td>
                  <td>{app.purpose}</td>
                  <td><StatusBadge status={app.status} /></td>
                  <td>
                    {app.status === 'Pending' && (
                      <div className="action-buttons">
                        <button className="btn-approve" onClick={() => handleStatusUpdate(app.id, 'Approved')}>Approve</button>
                        <button className="btn-reject" onClick={() => handleStatusUpdate(app.id, 'Rejected')}>Reject</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
