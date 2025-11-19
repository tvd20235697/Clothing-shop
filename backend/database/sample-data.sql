-- Sample Data for Fashion Store
USE FashionStoreDB;
GO

-- Insert Sample Users
INSERT INTO users (name, email, phone, password, role) VALUES
(N'Nguyễn Văn A', 'user1@example.com', '0901234567', '$2a$10$dummyHashedPassword', 'USER'),
(N'Trần Thị B', 'user2@example.com', '0902345678', '$2a$10$dummyHashedPassword', 'USER'),
(N'Admin', 'admin@fashionstore.com', '0969272243', '$2a$10$dummyHashedPassword', 'ADMIN');
GO

-- Insert Sample Products
INSERT INTO products (name, category, price, sale_price, image, description, stock, sizes) VALUES
(N'Áo Thun Nam Basic', N'Áo Nam', 199000, 149000, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop', N'Áo thun nam chất liệu cotton 100%, thoáng mát, form regular fit', 50, 'S,M,L,XL,XXL'),
(N'Áo Sơ Mi Trắng', N'Áo Nam', 349000, NULL, 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop', N'Áo sơ mi trắng công sở, chất liệu cao cấp, dễ phối đồ', 30, 'S,M,L,XL'),
(N'Quần Jean Nam Slim Fit', N'Quần Nam', 450000, 359000, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop', N'Quần jean nam form slim fit, chất denim cao cấp', 40, '28,29,30,31,32,33,34'),
(N'Áo Khoác Hoodie', N'Áo Nam', 550000, NULL, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop', N'Áo khoác hoodie unisex, chất nỉ bông mềm mại', 25, 'M,L,XL,XXL'),
(N'Váy Maxi Nữ', N'Váy Nữ', 399000, NULL, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop', N'Váy maxi nữ dáng dài, phù hợp đi dự tiệc', 20, 'S,M,L'),
(N'Áo Thun Nữ Croptop', N'Áo Nữ', 179000, 129000, 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=500&fit=crop', N'Áo thun nữ form croptop, trẻ trung năng động', 35, 'S,M,L'),
(N'Quần Short Kaki', N'Quần Nam', 280000, NULL, 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=500&fit=crop', N'Quần short kaki nam, phù hợp mùa hè', 45, '28,29,30,31,32'),
(N'Đầm Công Sở Nữ', N'Váy Nữ', 520000, NULL, 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=500&fit=crop', N'Đầm công sở nữ thanh lịch, sang trọng', 15, 'S,M,L,XL');
GO

-- Insert Sample Discount Codes
INSERT INTO discount_codes (code, discount_type, discount_value, description, min_order_amount, expiry_date, is_active) VALUES
('WELCOME2024', 'percentage', 10, N'Giảm 10% cho đơn hàng đầu tiên', 200000, '2024-12-31', 1),
('FLASH50K', 'fixed', 50000, N'Giảm 50,000đ cho đơn từ 500,000đ', 500000, '2024-12-31', 1);
GO

-- Insert Sample Reviews
INSERT INTO reviews (product_id, author_name, rating, review_text) VALUES
(1, N'Nguyễn Văn A', 5, N'Chất vải rất tốt, mặc thoáng mát. Rất hài lòng với sản phẩm!'),
(1, N'Trần Thị B', 4, N'Áo đẹp, form chuẩn. Giá cả hợp lý.'),
(3, N'Phạm Minh D', 5, N'Quần jean chất lượng tốt, form đẹp, ôm vừa vặn!'),
(3, N'Hoàng Văn E', 4, N'Chất denim dày dặn, bền. Đáng tiền!');
GO




















