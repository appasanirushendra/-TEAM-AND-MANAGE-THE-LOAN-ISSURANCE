import React from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import LoanCard from '../../components/LoanCard/LoanCard';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const menuItems = [
    { name: 'Dashboard', path: '/student-dashboard' },
    { name: 'Apply for Loan', path: '/apply-loan' },
    { name: 'Track Application', path: '/student-dashboard' }, // Link to this page
    { name: 'Notifications', path: '#' },
    { name: 'Profile', path: '#' },
  ];

  const availableLoans = [
    { programName: 'Education Loan', maxAmount: '₹5,00,000', interestRate: 8.5, maxTenure: 60 },
    { programName: 'Personal Loan', maxAmount: '₹2,00,000', interestRate: 12.0, maxTenure: 36 },
    { programName: 'Skill Development Loan', maxAmount: '₹1,50,000', interestRate: 7.0, maxTenure: 48 },
  ];

  const studentApplications = [
    { id: 'APP001', amount: '₹1,00,000', purpose: 'College Fees', status: 'Pending' },
    { id: 'APP002', amount: '₹50,000', purpose: 'Laptop Purchase', status: 'Approved' },
    { id: 'APP003', amount: '₹75,000', purpose: 'Hostel Fees', status: 'Rejected' },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar menuItems={menuItems} />
      <div className="dashboard-content">
        <Navbar />
        <main className="dashboard-main">
          <h2>Available Loan Programs</h2>
          <div className="loan-cards-container">
            {availableLoans.map((loan, index) => (
              <LoanCard key={index} loan={loan} />
            ))}
          </div>

          <h2 className="section-title">Your Loan Applications</h2>
          <table className="applications-table">
            <thead>
              <tr>
                <th>Application ID</th>
                <th>Amount</th>
                <th>Purpose</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {studentApplications.map((app, index) => (
                <tr key={index}>
                  <td>{app.id}</td>
                  <td>{app.amount}</td>
                  <td>{app.purpose}</td>
                  <td><StatusBadge status={app.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;
