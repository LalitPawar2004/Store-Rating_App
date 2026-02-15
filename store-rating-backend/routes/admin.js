const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const db = require('../config/db');


// ✅ Get all users (admin only)
router.get('/users', auth('admin'), async (req, res) => {
  try {

    // Get all non-admin users
    const [users] = await db.query(`
      SELECT id, username, role, created_at
      FROM users
      WHERE role != 'admin'
    `);

    // Get ratings statistics for each user
    const usersWithStats = await Promise.all(
      users.map(async (user) => {

        const [ratings] = await db.query(`
          SELECT rating
          FROM ratings
          WHERE user_id = ?
        `, [user.id]);

        const ratingsCount = ratings.length;

        const avgRating = ratingsCount > 0
          ? (ratings.reduce((acc, curr) => acc + curr.rating, 0) / ratingsCount).toFixed(2)
          : "0.00";

        return {
          ...user,
          ratingsCount,
          avgRating
        };
      })
    );

    res.json(usersWithStats);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


// ✅ Delete user (admin only)
router.delete('/users/:id', auth('admin'), async (req, res) => {
  try {

    const userId = req.params.id;

    const [rows] = await db.query(
      "SELECT id, role FROM users WHERE id = ?",
      [userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = rows[0];

    // If store owner, delete their store (ratings auto-delete via FK)
    if (user.role === 'store_owner') {
      await db.query(
        "DELETE FROM stores WHERE owner_id = ?",
        [userId]
      );
    }

    // Delete user (ratings auto-delete via FK)
    await db.query(
      "DELETE FROM users WHERE id = ?",
      [userId]
    );

    res.json({ message: 'User deleted successfully' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


module.exports = router;
