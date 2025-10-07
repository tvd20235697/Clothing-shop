# 🔗 Hướng Dẫn Tích Hợp Frontend - Backend

## 📋 Tổng Quan

Ứng dụng Fashion Store đã được tích hợp giữa:
- **Frontend**: React.js (Port 3000)
- **Backend**: Spring Boot (Port 8080)
- **Database**: SQL Server

## ✅ Đã Hoàn Thành

### 1. **Backend Spring Boot** ✔️
- ✅ 27 API endpoints
- ✅ JWT Authentication  
- ✅ SQL Server database
- ✅ CORS configured
- ✅ Security & validation

### 2. **Frontend React** ✔️
- ✅ Axios installed
- ✅ 7 Service files (API wrappers)
- ✅ AppContext updated với API calls
- ✅ Auth với JWT token storage
- ✅ Login/Register tích hợp backend

### 3. **API Services Created** ✔️
```
src/services/
├── api.js              # Axios instance với interceptors
├── authService.js      # Login/Register/Logout
├── productService.js   # Product CRUD
├── orderService.js     # Order management
├── reviewService.js    # Reviews
├── discountService.js  # Discount codes
├── contactService.js   # Contact messages
└── userService.js      # User management
```

## 🚀 Cách Chạy Ứng Dụng

### 1. **Chạy Backend (Port 8080)**

```bash
# Terminal 1 - Backend
cd backend

# Đảm bảo SQL Server đang chạy và đã tạo database
# Cấu hình application.properties với password SQL Server

mvn clean install
mvn spring-boot:run
```

Backend API: `http://localhost:8080`

### 2. **Chạy Frontend (Port 3000)**

```bash
# Terminal 2 - Frontend
cd d:\Project_jobfair\clothing

npm start
```

Frontend: `http://localhost:3000`

## 🔐 Authentication Flow

### Register:
1. User điền form đăng ký
2. Frontend gọi `POST /api/auth/register`
3. Backend tạo user, hash password, return JWT
4. Frontend lưu token vào `localStorage`
5. Auto login và redirect

### Login:
1. User điền email/password
2. Frontend gọi `POST /api/auth/login`
3. Backend verify, return JWT
4. Frontend lưu token và user info
5. Redirect to home

### Protected Requests:
- Token tự động thêm vào header: `Authorization: Bearer <token>`
- Nếu token hết hạn → Auto redirect to login

## 📡 API Integration Status

| Feature | Frontend | Backend | Status |
|---------|----------|---------|--------|
| Authentication | ✅ | ✅ | Integrated |
| Products List | ✅ | ✅ | Integrated |
| Product Detail | ✅ | ✅ | Integrated |
| Reviews | ✅ | ✅ | Integrated |
| Orders | ⚠️ | ✅ | Partial |
| Cart | ⚠️ | N/A | Local only |
| Discount Codes | ⚠️ | ✅ | Partial |
| Admin Products | ⚠️ | ✅ | Partial |
| Admin Orders | ⚠️ | ✅ | Partial |
| Admin Users | ⚠️ | ✅ | Partial |
| Contact Form | ⚠️ | ✅ | Partial |

**Legend:**
- ✅ Fully integrated
- ⚠️ Needs testing/updates
- ❌ Not integrated

## 🛠️ Cấu Hình

### Frontend `.env` (Tạo file này):
```env
REACT_APP_API_URL=http://localhost:8080/api
```

### Backend `application.properties`:
```properties
# Đã configured
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=FashionStoreDB;...
spring.datasource.password=YOUR_PASSWORD
jwt.secret=yourSecretKey...
```

## 🧪 Testing

### Test Backend API:
```bash
# Get products
curl http://localhost:8080/api/products

# Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"123456"}'
```

### Test Frontend:
1. Mở `http://localhost:3000`
2. Đăng ký tài khoản mới
3. Đăng nhập
4. Xem sản phẩm (load từ API)
5. Đặt hàng

## 📝 Next Steps (Nếu Cần)

### Các chỗ có thể cần update thêm:

1. **Order Creation**: Update createOrder trong AppContext
2. **Cart Sync**: Có thể lưu cart vào backend
3. **Contact Form**: Gọi API thay vì chỉ lưu local
4. **Admin Functions**: Test đầy đủ CRUD operations
5. **Error Handling**: Hiển thị lỗi từ backend đẹp hơn
6. **Loading States**: Thêm spinners khi fetch data

## 🔍 Debugging

### Backend không start:
- Check SQL Server running
- Verify database exists
- Check application.properties password

### Frontend không connect:
- Verify backend running on port 8080
- Check CORS configuration
- Check browser console for errors

### 401 Unauthorized:
- Token expired → Login lại
- Token không đúng → Clear localStorage
- API endpoint requires auth → Add token

## 📦 Dependencies

### Backend (pom.xml):
- Spring Boot Web
- Spring Data JPA
- SQL Server Driver
- Spring Security
- JWT (jjwt)
- Lombok

### Frontend (package.json):
- react
- react-router-dom
- lucide-react
- **axios** ⭐ (mới thêm)

## 💡 Tips

- Luôn chạy backend trước, frontend sau
- Check console logs để debug
- SQL Server phải chạy trước khi start backend
- Token lưu trong localStorage
- CORS đã config cho localhost:3000

## ✨ Completed Integration

✅ **Authentication System**: Hoàn chỉnh với JWT
✅ **Product Management**: Fetch từ database
✅ **API Services**: 7 service files
✅ **Auto Token Injection**: Axios interceptors
✅ **Error Handling**: Redirect khi unauthorized

Ứng dụng đã sẵn sàng! 🎉

