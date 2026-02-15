import React, { useState, useEffect } from 'react';
import { getStores, rateStore } from '../../services/auth';

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRatings, setSelectedRatings] = useState({});

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const response = await getStores();
      setStores(response.data);
    } catch (error) {
      console.error('Error fetching stores:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRatingChange = (storeId, rating) => {
    setSelectedRatings(prev => ({
      ...prev,
      [storeId]: rating
    }));
  };

  const submitRating = async (storeId) => {
    const rating = selectedRatings[storeId];

    if (!rating || rating < 1 || rating > 5) {
      alert('Please select a rating between 1 and 5');
      return;
    }

    try {
      await rateStore(storeId, rating);
      alert('Rating submitted successfully!');
      fetchStores();
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to submit rating');
    }
  };

  if (loading) return <div>Loading stores...</div>;

  return (
    <div style={styles.container}>
      <h2>Available Stores</h2>

      {stores.length === 0 ? (
        <p>No stores available</p>
      ) : (
        stores.map(store => (
          <div key={store.id} style={styles.storeCard}>
            <h3>{store.name}</h3>
            <p><strong>Address:</strong> {store.address}</p>
            <p><strong>Contact:</strong> {store.contact}</p>
            <p>
              <strong>Average Rating:</strong>{" "}
              {store.average_rating
                ? parseFloat(store.average_rating).toFixed(2)
                : "0.00"} ⭐
            </p>

            <div style={styles.ratingSection}>
              <label>Rate this store: </label>

              <select
                value={selectedRatings[store.id] || ''}
                onChange={(e) =>
                  handleRatingChange(store.id, parseInt(e.target.value))
                }
                style={styles.select}
              >
                <option value="">-- Select --</option>
                {[1, 2, 3, 4, 5].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>

              <button
                onClick={() => submitRating(store.id)}
                style={styles.ratingButton}
              >
                Submit Rating
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto'
  },
  storeCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '20px',
    boxShadow: '0 6px 18px rgba(0, 0, 0, 0.06)'
  },
  ratingSection: {
    marginTop: '15px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  select: {
    padding: '8px',
    borderRadius: '6px',
    border: '1px solid #cbd5f5'
  },
  ratingButton: {
    padding: '8px 16px',
    borderRadius: '6px',
    border: 'none',
    background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
    color: 'white',
    cursor: 'pointer'
  }
};

export default UserDashboard;
