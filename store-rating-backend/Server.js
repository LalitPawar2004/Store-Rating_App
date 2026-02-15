const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db');

const authRoutes = require('./routes/auth');
const storeRoutes = require('./routes/stores');
const adminRoutes = require('./routes/admin');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


// ✅ Test MySQL Connection
(async () => {
  try {
    await db.query("SELECT 1");
    console.log("MySQL Connected Successfully!");
  } catch (err) {
    console.error("Database connection failed:", err);
    process.exit(1);
  }
})();


// Routes
app.use('/api/auth', authRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/admin', adminRoutes);


// ✅ Create Default Admin (MySQL Version)
const createDefaultAdmin = async () => {
  try {
    const [rows] = await db.query(
      "SELECT id FROM users WHERE username = ?",
      ['admin']
    );

    if (rows.length === 0) {
      const bcrypt = require('bcryptjs');
      const hashed = await bcrypt.hash('admin123', 10);

      await db.query(
        "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
        ['admin', hashed, 'admin']
      );

      console.log('Default admin user created');
    }

  } catch (err) {
    console.error('Error creating default admin:', err);
  }
};


const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  await createDefaultAdmin();
});
