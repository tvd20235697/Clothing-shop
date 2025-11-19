-- Migration script to add charity fund table
-- Run this script to add the charity fund feature

CREATE TABLE IF NOT EXISTS charity_funds (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_id BIGINT NOT NULL,
    order_total DECIMAL(10, 2) NOT NULL,
    charity_amount DECIMAL(10, 2) NOT NULL,
    contributed_at DATETIME NOT NULL,
    note VARCHAR(500),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create index for faster queries
CREATE INDEX idx_charity_funds_order_id ON charity_funds(order_id);
CREATE INDEX idx_charity_funds_contributed_at ON charity_funds(contributed_at);

-- Insert sample data (optional - for testing)
-- This will be populated automatically when orders are marked as completed



