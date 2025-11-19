-- =====================================================
-- RUN THIS FILE TO SETUP CHARITY FUND FEATURE
-- Chạy file này để thiết lập tính năng quỹ từ thiện
-- =====================================================

USE clothing_store;

-- Create charity_funds table
CREATE TABLE IF NOT EXISTS charity_funds (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_id BIGINT NOT NULL,
    order_total DECIMAL(10, 2) NOT NULL,
    charity_amount DECIMAL(10, 2) NOT NULL,
    contributed_at DATETIME NOT NULL,
    note VARCHAR(500),
    CONSTRAINT fk_charity_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_charity_funds_order_id ON charity_funds(order_id);
CREATE INDEX IF NOT EXISTS idx_charity_funds_contributed_at ON charity_funds(contributed_at);

-- Migrate existing completed orders to charity fund (5% contribution)
-- Tự động trích 5% từ các đơn hàng đã hoàn thành
INSERT INTO charity_funds (order_id, order_total, charity_amount, contributed_at, note)
SELECT 
    id,
    total,
    ROUND(total * 0.05, 2) as charity_amount,
    created_at,
    CONCAT('Đóng góp 5% từ đơn hàng #', id)
FROM orders
WHERE status = 'Đã giao hàng'
AND id NOT IN (SELECT order_id FROM charity_funds)
ORDER BY created_at DESC;

-- Display results
SELECT 
    COUNT(*) as total_contributions,
    SUM(charity_amount) as total_fund,
    MIN(contributed_at) as first_contribution,
    MAX(contributed_at) as latest_contribution
FROM charity_funds;

SELECT 'Migration completed successfully!' as message;



