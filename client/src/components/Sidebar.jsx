import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    
    <ul style={{ listStyle: 'none', padding: 0 }}>
      
      <li style={{ margin: '10px 0' }}>
        <Link to="/dashboard" style={{ color: '#fff', textDecoration: 'none' }}>Dashboard</Link>
      </li>
      <li style={{ margin: '10px 0' }}>
        <Link to="/employees" style={{ color: '#fff', textDecoration: 'none' }}>Employees</Link>
      </li>
      <li style={{ margin: '10px 0' }}>
        <Link to="/addemployee" style={{ color: '#fff', textDecoration: 'none' }}>Add Employee</Link>
      </li>
    </ul>
  );
}

export default Sidebar;