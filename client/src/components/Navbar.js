import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { isAdmin, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" onClick={closeMenu}>🛢️ Car Oil Co.</Link>
      </div>
      
      <button className="hamburger" onClick={toggleMenu}>
        <span className={menuOpen ? 'hamburger-line open' : 'hamburger-line'}></span>
        <span className={menuOpen ? 'hamburger-line open' : 'hamburger-line'}></span>
        <span className={menuOpen ? 'hamburger-line open' : 'hamburger-line'}></span>
      </button>

      <div className={menuOpen ? 'navbar-links active' : 'navbar-links'}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/products" onClick={closeMenu}>Products</Link>
        <Link to="/about" onClick={closeMenu}>About</Link>
        <Link to="/contact" onClick={closeMenu}>Contact</Link>
        {isAdmin ? (
          <>
            <Link to="/admin/dashboard" onClick={closeMenu}>Dashboard</Link>
            <button onClick={() => { logout(); closeMenu(); }} className="logout-btn">Logout</button>
          </>
        ) : (
          <Link to="/admin/login" onClick={closeMenu}>Admin Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
