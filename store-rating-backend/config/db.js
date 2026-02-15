const mysql = require('mysql2/promise');

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Lalit@123',
  database: 'store_rating_app'
});

module.exports = db;
