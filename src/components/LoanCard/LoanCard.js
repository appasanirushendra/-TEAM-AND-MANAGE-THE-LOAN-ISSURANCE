import React from 'react';
import './LoanCard.css';

const LoanCard = ({ loan }) => {
  return (
    <div className="loan-card">
      <h3>{loan.programName}</h3>
      <p><strong>Max Amount:</strong> {loan.maxAmount}</p>
      <p><strong>Interest Rate:</strong> {loan.interestRate}%</p>
      <p><strong>Max Tenure:</strong> {loan.maxTenure} months</p>
    </div>
  );
};

export default LoanCard;
