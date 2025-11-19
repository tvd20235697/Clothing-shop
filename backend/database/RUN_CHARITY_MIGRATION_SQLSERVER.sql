-- =====================================================
-- RUN THIS FILE IN SQL SERVER (SSMS)
-- Chạy file này trong SQL Server Management Studio
-- =====================================================

USE FashionStoreDB;
GO

-- Create charity_funds table for SQL Server
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[charity_funds]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[charity_funds] (
        [id] BIGINT IDENTITY(1,1) PRIMARY KEY,
        [order_id] BIGINT NOT NULL,
        [order_total] DECIMAL(10, 2) NOT NULL,
        [charity_amount] DECIMAL(10, 2) NOT NULL,
        [contributed_at] DATETIME2 NOT NULL DEFAULT GETDATE(),
        [note] NVARCHAR(500),
        CONSTRAINT [FK_charity_order] FOREIGN KEY ([order_id]) 
            REFERENCES [dbo].[orders]([id]) ON DELETE CASCADE
    );
    
    PRINT 'Table charity_funds created successfully!';
END
ELSE
BEGIN
    PRINT 'Table charity_funds already exists!';
END
GO

-- Create indexes for better performance
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'idx_charity_funds_order_id' AND object_id = OBJECT_ID('charity_funds'))
BEGIN
    CREATE NONCLUSTERED INDEX [idx_charity_funds_order_id] 
    ON [dbo].[charity_funds] ([order_id]);
    PRINT 'Index idx_charity_funds_order_id created!';
END
GO

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'idx_charity_funds_contributed_at' AND object_id = OBJECT_ID('charity_funds'))
BEGIN
    CREATE NONCLUSTERED INDEX [idx_charity_funds_contributed_at] 
    ON [dbo].[charity_funds] ([contributed_at] DESC);
    PRINT 'Index idx_charity_funds_contributed_at created!';
END
GO

-- Migrate existing completed orders to charity fund (5% contribution)
-- Tự động trích 5% từ các đơn hàng đã hoàn thành
INSERT INTO [dbo].[charity_funds] ([order_id], [order_total], [charity_amount], [contributed_at], [note])
SELECT 
    o.[id],
    o.[total],
    ROUND(o.[total] * 0.05, 2) as charity_amount,
    o.[created_at],
    CONCAT(N'Đóng góp 5% từ đơn hàng #', o.[id])
FROM [dbo].[orders] o
WHERE o.[status] = N'Đã giao hàng'
AND o.[id] NOT IN (SELECT [order_id] FROM [dbo].[charity_funds])
ORDER BY o.[created_at] DESC;
GO

-- Display results
SELECT 
    COUNT(*) as total_contributions,
    CAST(SUM([charity_amount]) AS DECIMAL(18,2)) as total_fund,
    MIN([contributed_at]) as first_contribution,
    MAX([contributed_at]) as latest_contribution
FROM [dbo].[charity_funds];
GO

-- Show recent contributions
SELECT TOP 10
    [id],
    [order_id],
    [order_total],
    [charity_amount],
    [contributed_at],
    [note]
FROM [dbo].[charity_funds]
ORDER BY [contributed_at] DESC;
GO

PRINT '=====================================================';
PRINT 'Migration completed successfully!';
PRINT 'Hoàn thành migration! Quỹ từ thiện đã sẵn sàng!';
PRINT '=====================================================';
GO



