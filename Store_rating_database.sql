CREATE DATABASE store_rating_app;
USE store_rating_app;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user','store_owner','admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE stores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  address VARCHAR(255) NOT NULL,
  contact VARCHAR(100) NOT NULL,
  owner_id INT NOT NULL,
  average_rating DECIMAL(3,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE ratings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  store_id INT NOT NULL,
  rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_rating (user_id, store_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE
);

-- see all users
SELECT * FROM users;
SELECT * FROM stores;
SELECT * FROM ratings;

-- See Only Normal Users
SELECT * FROM users WHERE role = 'user';

-- see only store owner
SELECT * FROM users WHERE role = 'store_owner';

-- See Admin Users
SELECT * FROM users WHERE role = 'admin';

-- See Stores With Their Owners
SELECT 
  s.id,
  s.name,
  u.username AS owner
FROM stores s
JOIN users u ON s.owner_id = u.id;

-- See Ratings With Usernames
SELECT 
  r.rating,
  u.username,
  s.name AS store
FROM ratings r
JOIN users u ON r.user_id = u.id
JOIN stores s ON r.store_id = s.id;
