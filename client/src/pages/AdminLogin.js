import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const AdminLogin = () => {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const loginSuccess = login(form.email, form.password);
    
    if (loginSuccess) {
      setSuccess(true);
      setError('');
    } else {
      setError('Invalid credentials');
      setSuccess(false);
    }
  };

  if (success) {
    return (
      <div className="admin-login-page">
        <div className="success-message">
          <h3>✅ Login Successful!</h3>
          <p>Welcome, Admin!</p>
          <Link to="/admin/dashboard" className="btn-login">Go to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-login-page">
      <h2>Admin Login</h2>
      <form onSubmit={handleSubmit} className="admin-login-form">
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input 
            id="email"
            name="email" 
            type="email"
            value={form.email} 
            onChange={handleChange} 
            placeholder="admin@caroil.com" 
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input 
            id="password"
            name="password" 
            type="password" 
            value={form.password} 
            onChange={handleChange} 
            placeholder="Password" 
          />
        </div>

        <button type="submit">Login</button>
        {error ? <div className="error-message">{error}</div> : null}
      </form>
      
      <div className="login-hint">
        <p><strong>Demo:</strong> admin@caroil.com / admin123</p>
      </div>
    </div>
  );
};

export default AdminLogin;
