import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing/Landing';
import StudentLogin from './pages/StudentLogin/StudentLogin';
import AdminLogin from './pages/AdminLogin/AdminLogin';
import StudentDashboard from './pages/StudentDashboard/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard/AdminDashboard';
import ApplyLoan from './pages/ApplyLoan/ApplyLoan';
import ManageTeam from './pages/ManageTeam/ManageTeam';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/apply-loan" element={<ApplyLoan />} />
        <Route path="/manage-team" element={<ManageTeam />} />
      </Routes>
    </Router>
  );
}

export default App;
