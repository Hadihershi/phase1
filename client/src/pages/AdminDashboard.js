import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const { isAdmin } = useContext(AuthContext);
  const [title] = useState('Admin Dashboard');

  return (
    <div className="admin-dashboard">
      <h2>{title}</h2>
      
      {isAdmin ? (
        <>
          <p className="welcome-message">Welcome, Admin!</p>
          
          <div className="dashboard-cards">
            <div className="dashboard-card">
              <h3>📦 Categories</h3>
              <p>Manage product categories</p>
              <Link to="/admin/categories" className="dashboard-link">Go to Categories</Link>
            </div>

            <div className="dashboard-card">
              <h3>🛢️ Products</h3>
              <p>Manage products</p>
              <Link to="/admin/products" className="dashboard-link">Go to Products</Link>
            </div>
          </div>
        </>
      ) : (
        <div className="not-logged-in">
          <p>You are not logged in.</p>
          <Link to="/admin/login" className="btn-login">Login</Link>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
