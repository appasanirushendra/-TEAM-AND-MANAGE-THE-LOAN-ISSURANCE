import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import './ApplyLoan.css';

const ApplyLoan = () => {
  const menuItems = [
    { name: 'Dashboard', path: '/student-dashboard' },
    { name: 'Apply for Loan', path: '/apply-loan' },
    { name: 'Track Application', path: '/student-dashboard' },
    { name: 'Notifications', path: '#' },
    { name: 'Profile', path: '#' },
  ];

  const [formData, setFormData] = useState({ amount: '', purpose: '', repayment: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { amount, purpose, repayment } = formData;
    if (!amount || !purpose || !repayment) {
      setError('All fields are required.');
      return;
    }
    if (isNaN(amount) || amount <= 0) {
      setError('Please enter a valid loan amount.');
      return;
    }
    if (isNaN(repayment) || repayment <= 0) {
      setError('Please enter a valid repayment period.');
      return;
    }

    const newApplication = {
      id: `APP${Date.now()}`,
      amount: `₹${Number(amount).toLocaleString('en-IN')}`,
      purpose,
      repayment,
      status: 'Pending',
    };

    const existingApplications = JSON.parse(localStorage.getItem('studentApplications')) || [];
    localStorage.setItem('studentApplications', JSON.stringify([...existingApplications, newApplication]));

    alert('Application submitted successfully!');
    navigate('/student-dashboard');
  };

  return (
    <div className="dashboard-layout">
      <Sidebar menuItems={menuItems} />
      <div className="dashboard-content">
        <Navbar />
        <main className="dashboard-main">
          <h2>Apply for a New Loan</h2>
          <form className="loan-form" onSubmit={handleSubmit} noValidate>
            {error && <p className="error-message">{error}</p>}
            <div className="form-group">
              <label htmlFor="amount">Loan Amount (₹)</label>
              <input type="number" id="amount" value={formData.amount} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="purpose">Purpose</label>
              <textarea id="purpose" rows="3" value={formData.purpose} onChange={handleChange}></textarea>
            </div>
            <div className="form-group">
              <label htmlFor="repayment">Repayment Months</label>
              <input type="number" id="repayment" value={formData.repayment} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="documents">Upload Documents (Dummy)</label>
              <input type="file" id="documents" />
            </div>
            <button type="submit" className="submit-btn">Submit Application</button>
          </form>
        </main>
      </div>
    </div>
  );
};

export default ApplyLoan;
