import React from 'react';
import './TeamTable.css';

const TeamTable = ({ members, onEdit, onRemove }) => {
  return (
    <table className="team-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Role</th>
          <th>Phone</th>
          <th>Email</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {members.map((member) => (
          <tr key={member.id}>
            <td>{member.name}</td>
            <td>{member.role}</td>
            <td>{member.phone}</td>
            <td>{member.email}</td>
            <td>
              <div className="action-buttons">
                <button className="btn-edit" onClick={() => onEdit(member)}>Edit</button>
                <button className="btn-remove" onClick={() => onRemove(member.id)}>Remove</button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TeamTable;
