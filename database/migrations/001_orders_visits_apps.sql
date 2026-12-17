-- Run this ONCE on an existing Topaz Digital database that was created before the
-- order flow, application tracker and visit stats were added.
-- Usage: mysql -u USER -p topaz_digital < database/migrations/001_orders_visits_apps.sql

ALTER TABLE orders
  ADD COLUMN ref VARCHAR(40) NULL UNIQUE,
  ADD COLUMN customer_phone VARCHAR(50) NULL,
  ADD COLUMN items_json LONGTEXT NULL,
  ADD COLUMN payment_method VARCHAR(50) DEFAULT 'mpesa',
  ADD COLUMN payment_ref VARCHAR(100) NULL,
  ADD COLUMN notes TEXT NULL;

CREATE TABLE IF NOT EXISTS applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ref VARCHAR(40) NOT NULL UNIQUE,
  service_slug VARCHAR(191),
  service_title VARCHAR(255),
  customer_name VARCHAR(191),
  customer_phone VARCHAR(50),
  status VARCHAR(50) DEFAULT 'received',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS visits (
  id INT AUTO_INCREMENT PRIMARY KEY,
  path VARCHAR(255) NOT NULL,
  referrer VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_visits_created (created_at),
  INDEX idx_visits_path (path)
);
