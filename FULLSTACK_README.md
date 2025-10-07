# 👔 Fashion Store - Full Stack E-commerce Application

Ứng dụng thương mại điện tử bán quần áo thời trang với đầy đủ tính năng cho User và Admin.

## 🏗️ Kiến Trúc

```
Fashion Store
├── Frontend (React.js)          → Port 3000
├── Backend (Spring Boot)        → Port 8080  
└── Database (SQL Server)        → Port 1433
```

## ⚡ Tech Stack

### Frontend
- **React.js** 18
- **React Router** v6
- **Axios** - HTTP client
- **Lucide React** - Icons
- **CSS3** - Custom styling

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Security** + **JWT**
- **Spring Data JPA**
- **SQL Server** - Database
- **Lombok** - Boilerplate reduction

## 🎯 Tính Năng Chính

### 👤 Dành Cho User

#### 🏠 **Trang Chủ**
- Hero slideshow với ảnh thời trang
- Product carousel tự động chuyển
- Features section
- Newsletter signup

#### 🛍️ **Sản Phẩm**
- Advanced filter bar (Tìm kiếm, Danh mục, Khoảng giá)
- Product grid responsive
- Click vào product → Chi tiết
- Giá sale hiển thị (giá cũ gạch ngang)

#### 📦 **Chi Tiết Sản Phẩm**
- Hình ảnh lớn
- Chọn size (bắt buộc)
- Điều chỉnh số lượng
- Thêm vào giỏ hàng
- Đánh giá & reviews
- Form viết review mới

#### 🛒 **Giỏ Hàng**
- Hiển thị sản phẩm với size
- Giá sale nếu có
- Tăng/giảm số lượng
- **Áp dụng mã giảm giá**
- Tính tổng tự động
- **Yêu cầu đăng nhập** để đặt hàng

#### 🎁 **Khuyến Mãi**
- Danh sách mã giảm giá
- Copy mã dễ dàng
- Sản phẩm đang sale
- Badge "Riêng cho bạn"

#### 📞 **Liên Hệ**
- Form gửi tin nhắn
- Google Maps
- Thông tin liên hệ đầy đủ

#### 👤 **Tài Khoản**
- Thông tin cá nhân
- Lịch sử đơn hàng
- Đăng xuất

#### 💬 **Chatbot**
- AI chatbot hỗ trợ 24/7
- Trả lời tự động
- Quick questions
- UI đẹp mắt

### 👨‍💼 Dành Cho Admin

#### 📊 **Dashboard**
- 6 stat cards (Sản phẩm, Đơn hàng, Doanh thu, TB đơn, Users, Tin nhắn)
- Bảng đơn hàng gần đây
- Quick actions

#### 📦 **Quản Lý Sản Phẩm**
- CRUD operations
- Upload hình ảnh
- Quản lý stock
- Set sizes

#### 🛒 **Quản Lý Đơn Hàng**
- Xem tất cả đơn hàng
- Cập nhật trạng thái
- Chi tiết đơn hàng

#### 👥 **Quản Lý Người Dùng**
- Danh sách users
- Tìm kiếm
- Xóa user (với confirm modal)

#### 🎁 **Quản Lý Khuyến Mãi**
- Set giá sale cho sản phẩm
- Tạo mã giảm giá
- Mã cho tất cả hoặc 1 user
- % hoặc số tiền cố định

#### 💬 **Tin Nhắn Liên Hệ**
- Bell notification trên header
- Dropdown preview 5 tin mới nhất
- Trang xem chi tiết
- Đánh dấu đã đọc/chưa đọc

## 🚀 Cách Chạy

### Bước 1: Setup SQL Server

```bash
# Cài SQL Server và SSMS
# Mở SSMS, chạy:
backend/database/schema.sql

# (Optional) Dữ liệu mẫu:
backend/database/sample-data.sql
```

### Bước 2: Cấu Hình Backend

```properties
# File: backend/src/main/resources/application.properties
spring.datasource.password=YOUR_SQL_SERVER_PASSWORD
```

### Bước 3: Chạy Backend

```bash
cd backend
mvn spring-boot:run
```

Backend: `http://localhost:8080`

### Bước 4: Chạy Frontend

```bash
cd d:\Project_jobfair\clothing
npm start
```

Frontend: `http://localhost:3000`

## 📡 API Endpoints

### Public APIs
- `POST /api/auth/register` - Đăng ký
- `POST /api/auth/login` - Đăng nhập
- `GET /api/products` - Lấy sản phẩm
- `GET /api/products/{id}` - Chi tiết SP
- `GET /api/products/sale` - SP sale
- `POST /api/reviews` - Tạo review
- `POST /api/contact` - Liên hệ
- `GET /api/discount-codes/public/available` - Mã giảm giá

### Protected APIs (Requires JWT)
- `POST /api/orders` - Tạo đơn hàng
- `GET /api/orders/my-orders` - Đơn của tôi

### Admin APIs (Requires ADMIN role)
- `/api/admin/products/**` - CRUD sản phẩm
- `/api/admin/orders/**` - Quản lý đơn
- `/api/admin/users/**` - Quản lý users
- `/api/admin/discount-codes/**` - Quản lý mã
- `/api/admin/contacts/**` - Quản lý tin nhắn

## 🗄️ Database Tables

1. **users** - Tài khoản người dùng
2. **products** - Sản phẩm
3. **orders** - Đơn hàng
4. **order_items** - Chi tiết đơn
5. **reviews** - Đánh giá SP
6. **discount_codes** - Mã giảm giá
7. **contact_messages** - Tin nhắn liên hệ

## 🔑 Tài Khoản Test

### Admin (Sau khi chạy sample-data.sql):
- Email: `admin@fashionstore.com`
- Password: `admin123` (Cần hash BCrypt)

### User:
- Đăng ký tài khoản mới qua `/register`

## 📱 Responsive Design

- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1199px)
- ✅ Mobile (< 768px)

## 🎨 UI/UX Features

- Gradient backgrounds
- Smooth animations
- Loading states
- Error handling
- Toast notifications
- Modals & dropdowns
- Carousels & sliders
- Form validation

## 🔐 Security

- **Password**: BCrypt hashing
- **JWT**: HS512 algorithm
- **CORS**: Configured
- **XSS Protection**: Input validation
- **SQL Injection**: JPA parameterized queries

## 📞 Thông Tin Liên Hệ

- **Địa chỉ**: Đại học Bách Khoa Hà Nội
- **Điện thoại**: 0969272243
- **Zalo**: 0969272243
- **Email**: tranvanduy2k5gtc@gmail.com

## 📚 Documentation

- `backend/README.md` - Backend overview
- `backend/SETUP_GUIDE.md` - Setup chi tiết
- `backend/API_DOCUMENTATION.md` - API docs
- `backend/PROJECT_STRUCTURE.md` - Cấu trúc
- `INTEGRATION_GUIDE.md` - Hướng dẫn tích hợp

## 🎉 Tổng Kết

### Frontend:
- ✅ 15+ pages/components
- ✅ Full responsive
- ✅ Modern UI/UX
- ✅ API integrated

### Backend:
- ✅ 27 REST APIs
- ✅ JWT Security
- ✅ SQL Server
- ✅ Complete CRUD

### Features:
- ✅ Authentication & Authorization
- ✅ Product catalog với sale prices
- ✅ Shopping cart
- ✅ Order management
- ✅ Review system
- ✅ Discount codes
- ✅ Contact form
- ✅ Admin dashboard
- ✅ Chatbot support
- ✅ Notifications

**Total**: Full-stack E-commerce application hoàn chỉnh! 🚀✨

## 🛠️ Troubleshooting

### Port đã được sử dụng:
```bash
# Frontend
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Backend
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

### SQL Server không kết nối:
- Bật TCP/IP trong SQL Server Configuration Manager
- Restart SQL Server service
- Check firewall cho port 1433

### CORS Error:
- Verify backend running
- Check CorsConfig.java có http://localhost:3000

---

**Phát triển bởi**: Fashion Store Team  
**Năm**: 2025  
**Version**: 1.0.0

