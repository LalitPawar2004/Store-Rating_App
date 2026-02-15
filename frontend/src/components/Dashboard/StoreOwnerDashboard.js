import React, { useState, useEffect } from 'react';
import { getStoreOwnerDashboard } from '../../services/auth';

const StoreOwnerDashboard = () => {
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStoreData();
  }, []);

  const fetchStoreData = async () => {
    try {
      const response = await getStoreOwnerDashboard();
      setStore(response.data);
    } catch (error) {
      console.error('Error fetching store data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading dashboard...</div>;
  if (!store) return <div>No store found</div>;

  return (
    <div style={styles.container}>
      <h2>Your Store Dashboard</h2>
      
      <div style={styles.storeInfo}>
        <h3>{store.name}</h3>
        <p><strong>Address:</strong> {store.address}</p>
        <p><strong>Contact:</strong> {store.contact}</p>
        <p>
          <strong>Average Rating:</strong>{" "}
          {store.average_rating
            ? parseFloat(store.average_rating).toFixed(2)
            : "0.00"} ⭐
        </p>
      </div>

      <h3>User Ratings</h3>
      {store.ratings && store.ratings.length === 0 ? (
        <p>No ratings yet</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>User</th>
              <th style={styles.th}>Rating</th>
            </tr>
          </thead>
          <tbody>
            {store.ratings && store.ratings.map((rating, index) => (
              <tr key={index}>
                <td style={styles.td}>
                  {rating.username || 'Unknown User'}
                </td>
                <td style={styles.td}>
                  {rating.rating} ⭐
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
    maxWidth: '900px',
    margin: '0 auto'
  },
  storeInfo: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '30px',
    boxShadow: '0 6px 18px rgba(0, 0, 0, 0.06)'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)'
  },
  th: {
    backgroundColor: '#eef2ff',
    padding: '12px',
    textAlign: 'left',
    fontWeight: '600'
  },
  td: {
    padding: '12px',
    borderTop: '1px solid #e5e7eb'
  }
};

export default StoreOwnerDashboard;
