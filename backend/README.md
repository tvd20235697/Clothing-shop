# Fashion Store Backend API

Backend API cho ứng dụng Fashion Store E-commerce sử dụng Spring Boot và SQL Server.

## 🛠️ Technologies

- **Java 17**
- **Spring Boot 3.2.0**
- **SQL Server** (SSMS)
- **Spring Security** + **JWT**
- **Spring Data JPA**
- **Lombok**
- **Maven**

## 📋 Prerequisites

- JDK 17 hoặc cao hơn
- Maven 3.6+
- SQL Server 2019+ (hoặc SQL Server Express)
- SQL Server Management Studio (SSMS)

## 🚀 Setup Instructions

### 1. Cài đặt Database

```bash
# Mở SQL Server Management Studio (SSMS)
# Kết nối đến SQL Server instance
# Chạy script tạo database:
```

Chạy file `database/schema.sql` để tạo database và tables.

Sau đó chạy `database/sample-data.sql` để thêm dữ liệu mẫu (optional).

### 2. Cấu hình Application

Mở file `src/main/resources/application.properties` và cập nhật:

```properties
# Thay đổi thông tin kết nối SQL Server
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=FashionStoreDB;encrypt=true;trustServerCertificate=true
spring.datasource.username=sa
spring.datasource.password=YOUR_PASSWORD_HERE

# Thay đổi JWT secret (nên dùng chuỗi dài và phức tạp)
jwt.secret=yourSecretKeyForJWTTokenGenerationMustBeLongEnoughForHS512Algorithm
```

### 3. Build và Run

```bash
# Navigate to backend directory
cd backend

# Build project
mvn clean install

# Run application
mvn spring-boot:run
```

Server sẽ chạy tại: `http://localhost:8080`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Đăng ký user mới
- `POST /api/auth/login` - Đăng nhập

### Products (Public)
- `GET /api/products` - Lấy tất cả sản phẩm
- `GET /api/products/{id}` - Lấy chi tiết sản phẩm
- `GET /api/products/category/{category}` - Lấy sản phẩm theo danh mục
- `GET /api/products/sale` - Lấy sản phẩm đang sale

### Orders (Authenticated)
- `POST /api/orders` - Tạo đơn hàng mới
- `GET /api/orders/my-orders` - Lấy đơn hàng của user

### Reviews (Public)
- `GET /api/reviews/product/{productId}` - Lấy reviews của sản phẩm
- `POST /api/reviews` - Tạo review mới

### Discount Codes (Public)
- `GET /api/discount-codes/public/available` - Lấy mã giảm giá có sẵn
- `POST /api/discount-codes/public/validate` - Validate mã giảm giá

### Contact (Public)
- `POST /api/contact` - Gửi tin nhắn liên hệ

### Admin Endpoints (Requires ADMIN role)
- `POST /api/admin/products` - Tạo sản phẩm mới
- `PUT /api/admin/products/{id}` - Cập nhật sản phẩm
- `DELETE /api/admin/products/{id}` - Xóa sản phẩm
- `PATCH /api/admin/products/{id}/sale-price` - Set giá sale
- `GET /api/admin/orders` - Lấy tất cả đơn hàng
- `PATCH /api/admin/orders/{id}/status` - Cập nhật trạng thái đơn
- `GET /api/admin/users` - Lấy tất cả users
- `DELETE /api/admin/users/{id}` - Xóa user
- `GET /api/admin/discount-codes` - Lấy tất cả mã giảm giá
- `POST /api/admin/discount-codes` - Tạo mã giảm giá
- `PUT /api/admin/discount-codes/{id}` - Cập nhật mã
- `DELETE /api/admin/discount-codes/{id}` - Xóa mã
- `GET /api/admin/contacts` - Lấy tin nhắn liên hệ
- `GET /api/admin/contacts/unread-count` - Đếm tin chưa đọc
- `PATCH /api/admin/contacts/{id}/read` - Đánh dấu đã đọc
- `DELETE /api/admin/contacts/{id}` - Xóa tin nhắn

## 🔐 Authentication

API sử dụng JWT (JSON Web Token) cho authentication.

### Cách sử dụng:
1. Đăng ký hoặc đăng nhập để nhận token
2. Thêm token vào header cho các request:
   ```
   Authorization: Bearer <your_token_here>
   ```

## 📊 Database Schema

### Tables:
- **users** - Thông tin người dùng
- **products** - Sản phẩm
- **orders** - Đơn hàng
- **order_items** - Chi tiết đơn hàng
- **reviews** - Đánh giá sản phẩm
- **discount_codes** - Mã giảm giá
- **contact_messages** - Tin nhắn liên hệ

## 🧪 Testing

```bash
# Run tests
mvn test
```

## 📝 Notes

- Mật khẩu được mã hóa bằng BCrypt
- Session management: Stateless (JWT)
- CORS enabled cho `http://localhost:3000` (React frontend)
- SQL Server sử dụng port mặc định 1433

## 🔧 Troubleshooting

### Kết nối SQL Server thất bại:
- Kiểm tra SQL Server đang chạy
- Verify SQL Server Authentication mode (Mixed Mode)
- Kiểm tra firewall cho port 1433
- Enable TCP/IP trong SQL Server Configuration Manager

### JWT Error:
- Đảm bảo `jwt.secret` đủ dài (>= 256 bits)
- Kiểm tra token expiration time

## 📞 Contact

Email: tranvanduy2k5gtc@gmail.com
Phone: 0969272243

