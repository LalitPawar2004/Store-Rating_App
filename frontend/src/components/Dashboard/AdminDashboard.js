import React, { useState, useEffect } from 'react';
import { getAdminStores, getAdminUsers, deleteStore, deleteUser } from '../../services/auth';

const AdminDashboard = () => {
  const [stores, setStores] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const [storesRes, usersRes] = await Promise.all([
        getAdminStores(),
        getAdminUsers()
      ]);

      setStores(storesRes.data);
      setUsers(usersRes.data);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteStore = async (storeId) => {
    if (window.confirm('Are you sure you want to delete this store?')) {
      try {
        await deleteStore(storeId);
        alert('Store deleted successfully');
        fetchAdminData();
      } catch (error) {
        alert('Failed to delete store');
      }
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(userId);
        alert('User deleted successfully');
        fetchAdminData();
      } catch (error) {
        alert('Failed to delete user');
      }
    }
  };

  if (loading) return <div>Loading admin dashboard...</div>;

  return (
    <div style={styles.container}>
      <h2>Admin Dashboard</h2>

      <h3>Store Owners</h3>
      {stores.length === 0 ? (
        <p>No stores found</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Store Name</th>
              <th>Owner</th>
              <th>Average Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {stores.map(store => (
              <tr key={store.id}>
                <td>{store.name}</td>
                <td>{store.owner_username || 'N/A'}</td>
                <td>
                  {store.average_rating
                    ? parseFloat(store.average_rating).toFixed(2)
                    : "0.00"}
                </td>
                <td>
                  <button
                    onClick={() => handleDeleteStore(store.id)}
                    style={styles.deleteButton}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h3 style={{ marginTop: '40px' }}>Users</h3>
      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Username</th>
              <th>Role</th>
              <th>Stores Rated</th>
              <th>Average Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.username}</td>
                <td>{user.role}</td>
                <td>{user.ratingsCount || 0}</td>
                <td>
                  {user.avgRating
                    ? parseFloat(user.avgRating).toFixed(2)
                    : "0.00"}
                </td>
                <td>
                  <button
                    onClick={() => handleDeleteUser(user.id)}
                    style={styles.deleteButton}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
    marginBottom: '30px'
  },
  deleteButton: {
    padding: '6px 12px',
    borderRadius: '6px',
    border: 'none',
    backgroundColor: '#ef4444',
    color: 'white',
    cursor: 'pointer'
  }
};

export default AdminDashboard;
