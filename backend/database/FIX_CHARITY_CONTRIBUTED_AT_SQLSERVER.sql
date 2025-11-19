-- =====================================================
-- FIX CHARITY CONTRIBUTED_AT TIME (SQL SERVER)
-- Sửa lại thời gian contributed_at về thời gian đặt hàng
-- thay vì thời gian giao hàng
-- =====================================================

USE FashionStoreDB;
GO

-- Kiểm tra dữ liệu hiện tại
SELECT 
    cf.id,
    cf.order_id,
    o.created_at as order_created_at,
    cf.contributed_at as current_contributed_at,
    CASE 
        WHEN cf.contributed_at != o.created_at THEN 'NEEDS FIX'
        ELSE 'OK'
    END as status
FROM charity_funds cf
JOIN orders o ON cf.order_id = o.id
ORDER BY cf.id;
GO

-- Update contributed_at = order created_at
UPDATE cf
SET cf.contributed_at = o.created_at
FROM charity_funds cf
JOIN orders o ON cf.order_id = o.id
WHERE cf.contributed_at != o.created_at;
GO

-- Kiểm tra lại sau khi fix
SELECT 
    COUNT(*) as total_fixed
FROM charity_funds cf
JOIN orders o ON cf.order_id = o.id
WHERE cf.contributed_at = o.created_at;
GO

PRINT 'Fix completed! All charity contributions now use order creation time.';
GO

-- Xem kết quả
SELECT TOP 10
    cf.id,
    cf.order_id,
    o.created_at as order_created_at,
    cf.contributed_at,
    cf.charity_amount,
    cf.note
FROM charity_funds cf
JOIN orders o ON cf.order_id = o.id
ORDER BY cf.contributed_at DESC;
GO



