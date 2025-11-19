-- Script để thêm quỹ từ thiện (5%) từ các đơn hàng tháng 8 và 9
-- Chạy script này SAU KHI đã insert orders

-- Xóa dữ liệu charity cũ của tháng 8-9 nếu có (để tránh duplicate)
DELETE FROM charity_funds WHERE contributed_at >= '2024-08-01' AND contributed_at < '2024-10-01';

-- Thêm quỹ từ thiện cho các đơn hàng tháng 8-9/2024
-- Tính 5% từ total của mỗi đơn
-- Sử dụng created_at của order làm contributed_at
INSERT INTO charity_funds (order_id, order_total, charity_amount, note, contributed_at) 
SELECT 
    id,
    total,
    total * 0.05,
    CONCAT('Đóng góp 5% từ đơn hàng #', id),
    created_at
FROM orders 
WHERE status = 'Đã giao hàng' 
AND created_at >= '2024-08-01 00:00:00' 
AND created_at < '2024-10-01 00:00:00';

-- Kiểm tra kết quả
SELECT 
    DATE_FORMAT(contributed_at, '%Y-%m') as month,
    COUNT(*) as total_contributions,
    SUM(charity_amount) as total_charity_amount
FROM charity_funds
WHERE contributed_at >= '2024-08-01' AND contributed_at < '2024-10-01'
GROUP BY DATE_FORMAT(contributed_at, '%Y-%m')
ORDER BY month;

-- Hiển thị tổng quỹ từ thiện
SELECT 
    'Tổng quỹ từ thiện tất cả thời gian:' as info,
    COUNT(*) as total_contributions,
    SUM(charity_amount) as total_fund
FROM charity_funds;

SELECT 'Script hoàn thành! Đã thêm quỹ từ thiện cho các đơn hàng tháng 8 và 9' as message;

