-- Run on existing databases: mysql -u USER -p topaz_digital < database/migrations/002_blogs.sql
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
