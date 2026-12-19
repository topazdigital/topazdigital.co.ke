-- Topaz Digital database schema (MySQL)
CREATE DATABASE IF NOT EXISTS topaz_digital CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE topaz_digital;

CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(191) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(191) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS settings (
  `key` VARCHAR(191) PRIMARY KEY,
  `value` TEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(191) NOT NULL UNIQUE,
  title VARCHAR(191) NOT NULL,
  category VARCHAR(100) NOT NULL,
  short_desc TEXT,
  description LONGTEXT,
  icon VARCHAR(100),
  price_from DECIMAL(10,2) DEFAULT 0,
  featured TINYINT(1) DEFAULT 0,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cyber_services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(191) NOT NULL UNIQUE,
  title VARCHAR(191) NOT NULL,
  category VARCHAR(100) NOT NULL,
  short_desc TEXT,
  description LONGTEXT,
  requirements TEXT,
  price DECIMAL(10,2) DEFAULT 0,
  turnaround VARCHAR(100),
  featured TINYINT(1) DEFAULT 0,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(191) NOT NULL UNIQUE,
  name VARCHAR(191) NOT NULL,
  parent VARCHAR(100),
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(191) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  subcategory VARCHAR(100),
  description LONGTEXT,
  price DECIMAL(10,2) DEFAULT 0,
  original_price DECIMAL(10,2) DEFAULT 0,
  image_url VARCHAR(500),
  source_url VARCHAR(500),
  featured TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS hosting_plans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(191) NOT NULL UNIQUE,
  name VARCHAR(191) NOT NULL,
  category VARCHAR(30) DEFAULT 'shared',
  price DECIMAL(10,2) DEFAULT 0,
  yearly_price DECIMAL(10,2) DEFAULT 0,
  period VARCHAR(50) DEFAULT 'month',
  storage VARCHAR(100),
  bandwidth VARCHAR(100),
  features JSON,
  popular TINYINT(1) DEFAULT 0,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS domain_tlds (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tld VARCHAR(50) NOT NULL UNIQUE,
  price DECIMAL(10,2) DEFAULT 0,
  renewal DECIMAL(10,2) DEFAULT 0,
  popular TINYINT(1) DEFAULT 0
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(191) NOT NULL,
  email VARCHAR(191) NOT NULL,
  phone VARCHAR(50),
  subject VARCHAR(255),
  message TEXT NOT NULL,
  read_flag TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS seo_pages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  path VARCHAR(191) NOT NULL UNIQUE,
  title VARCHAR(255),
  description TEXT,
  keywords TEXT,
  og_image VARCHAR(500),
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ref VARCHAR(40) NULL UNIQUE,
  customer_name VARCHAR(191),
  customer_email VARCHAR(191),
  customer_phone VARCHAR(50),
  product_id INT,
  amount DECIMAL(10,2),
  status VARCHAR(50) DEFAULT 'pending',
  items_json LONGTEXT,
  payment_method VARCHAR(50) DEFAULT 'mpesa',
  payment_ref VARCHAR(100),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);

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

CREATE TABLE IF NOT EXISTS applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ref VARCHAR(40) NOT NULL UNIQUE,
  service_slug VARCHAR(191),
  service_title VARCHAR(255),
  customer_name VARCHAR(191),
  customer_phone VARCHAR(50),
  customer_email VARCHAR(191),
  status VARCHAR(50) DEFAULT 'received',
  notes TEXT,
  details LONGTEXT,
  files LONGTEXT,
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

CREATE TABLE IF NOT EXISTS blogs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(191) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  excerpt TEXT,
  category VARCHAR(100) DEFAULT 'General',
  author VARCHAR(191) DEFAULT 'Topaz Digital',
  image_url VARCHAR(500),
  content LONGTEXT,
  source_url VARCHAR(500),
  status VARCHAR(20) DEFAULT 'published',
  published_at DATETIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_blogs_status (status),
  INDEX idx_blogs_published (published_at)
);
