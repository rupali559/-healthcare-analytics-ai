import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ background: '#1e40af', padding: '1rem 2rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <span style={{ color: 'white', fontWeight: 'bold', fontSize: '1.2rem' }}>Healthcare Analytics</span>
      <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
      <Link to="/upload" style={{ color: 'white', textDecoration: 'none' }}>Upload CSV</Link>
      <Link to="/chat" style={{ color: 'white', textDecoration: 'none' }}>AI Chatbot</Link>
    </nav>
  );
}

export default Navbar;
