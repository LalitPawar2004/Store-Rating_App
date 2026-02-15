const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const db = require('../config/db');


// ✅ Get all stores (public)
router.get('/', async (req, res) => {
  try {
    const [stores] = await db.query(`
      SELECT 
        s.id,
        s.name,
        s.address,
        s.contact,
        s.average_rating,
        s.created_at,
        u.username AS owner_username
      FROM stores s
      JOIN users u ON s.owner_id = u.id
    `);

    res.json(stores);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


// ✅ Get single store
router.get('/:id', async (req, res) => {
  try {
    const storeId = req.params.id;

    const [storeRows] = await db.query(`
      SELECT 
        s.*,
        u.username AS owner_username
      FROM stores s
      JOIN users u ON s.owner_id = u.id
      WHERE s.id = ?
    `, [storeId]);

    if (storeRows.length === 0) {
      return res.status(404).json({ error: 'Store not found' });
    }

    const store = storeRows[0];

    const [ratings] = await db.query(`
      SELECT 
        r.rating,
        r.created_at,
        u.username
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      WHERE r.store_id = ?
    `, [storeId]);

    res.json({
      ...store,
      ratings
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


// ✅ Rate a store (users only)
router.post('/:id/rate', auth('user'), async (req, res) => {
  try {
    const storeId = req.params.id;
    const userId = req.user.id;
    const { rating } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    // Check if store exists
    const [storeCheck] = await db.query(
      "SELECT id FROM stores WHERE id = ?",
      [storeId]
    );

    if (storeCheck.length === 0) {
      return res.status(404).json({ error: 'Store not found' });
    }

    // Insert or update rating
    await db.query(`
      INSERT INTO ratings (user_id, store_id, rating)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE rating = ?
    `, [userId, storeId, rating, rating]);

    // Update store average
    await db.query(`
      UPDATE stores
      SET average_rating = (
        SELECT AVG(rating)
        FROM ratings
        WHERE store_id = ?
      )
      WHERE id = ?
    `, [storeId, storeId]);

    res.json({ message: 'Rating submitted successfully' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


// ✅ Store owner's dashboard
router.get('/owner/dashboard', auth('store_owner'), async (req, res) => {
  try {
    const ownerId = req.user.id;

    const [storeRows] = await db.query(
      "SELECT * FROM stores WHERE owner_id = ?",
      [ownerId]
    );

    if (storeRows.length === 0) {
      return res.status(404).json({ error: 'Store not found' });
    }

    const store = storeRows[0];

    const [ratings] = await db.query(`
      SELECT 
        r.rating,
        r.created_at,
        u.username
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      WHERE r.store_id = ?
    `, [store.id]);

    res.json({
      ...store,
      ratings
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


// ✅ Admin: Get all stores with details
router.get('/admin/all', auth('admin'), async (req, res) => {
  try {
    const [stores] = await db.query(`
      SELECT 
        s.*,
        u.username AS owner_username
      FROM stores s
      JOIN users u ON s.owner_id = u.id
    `);

    res.json(stores);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


// ✅ Admin: Delete store
router.delete('/:id', auth('admin'), async (req, res) => {
  try {
    const storeId = req.params.id;

    const [storeCheck] = await db.query(
      "SELECT id FROM stores WHERE id = ?",
      [storeId]
    );

    if (storeCheck.length === 0) {
      return res.status(404).json({ error: 'Store not found' });
    }

    // Ratings auto-delete because of FOREIGN KEY CASCADE
    await db.query(
      "DELETE FROM stores WHERE id = ?",
      [storeId]
    );

    res.json({ message: 'Store deleted successfully' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


module.exports = router;
