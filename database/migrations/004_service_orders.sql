-- Run this ONCE on an existing Topaz Digital database.
-- Usage: mysql -u USER -p admin_topazdigital < database/migrations/004_service_orders.sql

CREATE TABLE IF NOT EXISTS service_orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ref VARCHAR(40) NULL UNIQUE,
  kind VARCHAR(20) NOT NULL,
  customer_name VARCHAR(191) NOT NULL,
  customer_email VARCHAR(191) NOT NULL,
  customer_phone VARCHAR(50) NOT NULL,
  item_json LONGTEXT,
  amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(30) DEFAULT 'pending',
  payment_method VARCHAR(30) DEFAULT 'mpesa',
  payment_ref VARCHAR(100),
  provision_ref VARCHAR(191),
  provision_message TEXT,
  provision_secret TEXT,
  admin_notes TEXT,
  expires_at DATE NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  paid_at TIMESTAMP NULL,
  completed_at TIMESTAMP NULL,
  INDEX idx_service_orders_status (status),
  INDEX idx_service_orders_kind (kind)
);

-- Hosting plans no longer promise a free domain. A domain is sold separately.
UPDATE hosting_plans
  SET features = '["10 Websites","Free SSL","Daily Backups","Priority Support","cPanel"]'
  WHERE slug = 'business';
UPDATE hosting_plans
  SET features = '["Unlimited Websites","Free SSL","Hourly Backups","24/7 Support","cPanel","CDN"]'
  WHERE slug = 'premium';
