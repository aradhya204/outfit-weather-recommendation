import React from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <Link to="/" style={{ textDecoration: 'none', color: '#333', marginBottom: '1rem', display: 'inline-block', fontWeight: 600 }}>&larr; Back to Home</Link>
      <div className="dashboard-box">
        <p>Dashboard - Empty Box</p>
      </div>
    </div>
  );
}
