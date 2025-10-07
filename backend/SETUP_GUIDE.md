# 🚀 Hướng Dẫn Setup Backend Fashion Store

## Bước 1: Cài Đặt SQL Server

### Windows:
1. Tải SQL Server Express: https://www.microsoft.com/en-us/sql-server/sql-server-downloads
2. Tải SQL Server Management Studio (SSMS): https://aka.ms/ssmsfullsetup
3. Cài đặt và khởi động SQL Server

### Cấu hình SQL Server:
1. Mở **SQL Server Configuration Manager**
2. Bật **TCP/IP** trong Protocols
3. Restart SQL Server service
4. Mở **SSMS** và kết nối với:
   - Server name: `localhost` hoặc `.\SQLEXPRESS`
   - Authentication: Windows Authentication hoặc SQL Server Authentication

## Bước 2: Tạo Database

1. Mở **SSMS**
2. Kết nối đến SQL Server
3. Mở file `backend/database/schema.sql`
4. Execute script (F5) để tạo database `FashionStoreDB`
5. (Optional) Chạy `backend/database/sample-data.sql` để thêm dữ liệu mẫu

## Bước 3: Cấu Hình Application Properties

Mở file `backend/src/main/resources/application.properties`:

```properties
# Thay YOUR_PASSWORD_HERE bằng mật khẩu SQL Server của bạn
spring.datasource.password=YOUR_PASSWORD_HERE

# Nếu dùng instance name khác, update URL:
# spring.datasource.url=jdbc:sqlserver://localhost\\SQLEXPRESS:1433;databaseName=FashionStoreDB;...
```

## Bước 4: Cài Đặt Java và Maven

### Java JDK 17+:
1. Tải từ: https://www.oracle.com/java/technologies/downloads/
2. Cài đặt và set JAVA_HOME

### Maven:
1. Tải từ: https://maven.apache.org/download.cgi
2. Cài đặt và thêm vào PATH

Kiểm tra:
```bash
java -version
mvn -version
```

## Bước 5: Build và Run Backend

```bash
# Di chuyển vào thư mục backend
cd backend

# Clean và build project
mvn clean install

# Run application
mvn spring-boot:run
```

Backend sẽ chạy tại: **http://localhost:8080**

## Bước 6: Test API

### Sử dụng Postman hoặc curl:

**Register:**
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "0123456789",
    "password": "password123"
  }'
```

**Get Products:**
```bash
curl http://localhost:8080/api/products
```

## 🔥 Troubleshooting

### Lỗi kết nối SQL Server:
```
The TCP/IP connection to the host localhost, port 1433 has failed
```
**Giải pháp:**
- Bật TCP/IP trong SQL Server Configuration Manager
- Restart SQL Server service
- Kiểm tra firewall

### Lỗi authentication:
```
Login failed for user 'sa'
```
**Giải pháp:**
- Bật SQL Server Authentication mode
- Reset password cho sa user
- Sử dụng Windows Authentication

### Lỗi Maven:
```
mvn not found
```
**Giải pháp:**
- Cài đặt Maven
- Thêm Maven bin folder vào PATH

## ✅ Verify Setup

1. Backend running: http://localhost:8080
2. Database created: Check SSMS có database `FashionStoreDB`
3. API responding: GET http://localhost:8080/api/products

## 🔗 Kết Nối Frontend

Frontend React đã được cấu hình sẵn CORS cho `http://localhost:3000`

Bạn sẽ cần update React app để gọi API backend thay vì dùng local state.

## 📞 Hỗ Trợ

Nếu gặp vấn đề, liên hệ:
- Email: tranvanduy2k5gtc@gmail.com
- Phone: 0969272243

