-- جدول العروض الترويجية
CREATE TABLE promotions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  type ENUM('percentage', 'fixed_amount', 'free_shipping', 'buy_x_get_y') NOT NULL,
  discount_value DECIMAL(10, 2),
  start_date DATETIME NOT NULL,
  end_date DATETIME NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  min_order_amount DECIMAL(12, 2),
  usage_limit INT,
  usage_count INT DEFAULT 0,
  coupon_code VARCHAR(50) UNIQUE,
  applies_to ENUM('all', 'categories', 'products') DEFAULT 'all',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_coupon (coupon_code),
  INDEX idx_active (is_active, start_date, end_date)
);

-- جدول تطبيق العروض على المنتجات
CREATE TABLE promotion_products (
  promotion_id INT NOT NULL,
  product_id INT NOT NULL,
  PRIMARY KEY (promotion_id, product_id),
  FOREIGN KEY (promotion_id) REFERENCES promotions(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- جدول تطبيق العروض على الفئات
CREATE TABLE promotion_categories (
  promotion_id INT NOT NULL,
  category_id INT NOT NULL,
  PRIMARY KEY (promotion_id, category_id),
  FOREIGN KEY (promotion_id) REFERENCES promotions(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);