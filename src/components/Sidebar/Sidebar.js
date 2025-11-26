import React from 'react';
import './Sidebar.css';

const Sidebar = ({ menuItems }) => {
  return (
    <aside className="sidebar">
      <ul className="sidebar-menu">
        {menuItems.map((item, index) => (
          <li key={index} className="sidebar-menu-item">
            <a href={item.path}>{item.name}</a>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
