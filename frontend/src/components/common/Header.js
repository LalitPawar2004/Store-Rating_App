import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header style={styles.header}>
      <div style={styles.logo}>
        <h2>Store Rating App</h2>
      </div>
      
      <div style={styles.nav}>
        {user ? (
          <>
            <span style={styles.welcome}>Welcome, {user.username} ({user.role})</span>
            {user.role === 'admin' && (
              <Link to="/dashboard/admin" style={styles.navLink}>Admin Dashboard</Link>
            )}
            {user.role === 'store_owner' && (
              <Link to="/dashboard/store-owner" style={styles.navLink}>Store Dashboard</Link>
            )}
            {user.role === 'user' && (
              <Link to="/dashboard/user" style={styles.navLink}>Browse Stores</Link>
            )}
            <button onClick={handleLogout} style={styles.logoutButton}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.navLink}>Login</Link>
            <Link to="/signup/user" style={styles.navLink}>Sign up as User</Link>
            <Link to="/signup/store-owner" style={styles.navLink}>Sign up as Store Owner</Link>
          </>
        )}
      </div>
    </header>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 0',
    marginBottom: '30px',
    borderBottom: '2px solid #e5e7eb'
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#4f46e5'
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  navLink: {
    textDecoration: 'none',
    color: '#4f46e5',
    fontWeight: '500',
    padding: '8px 16px',
    borderRadius: '6px',
    transition: 'all 0.2s'
  },
  welcome: {
    color: '#6b7280',
    marginRight: '10px'
  },
  logoutButton: {
    padding: '8px 16px',
    borderRadius: '6px',
    border: '1px solid #ef4444',
    background: 'transparent',
    color: '#ef4444',
    cursor: 'pointer',
    fontWeight: '500'
  }
};

export default Header;