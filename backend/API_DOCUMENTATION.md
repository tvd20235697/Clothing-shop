# 📖 Fashion Store API Documentation

Base URL: `http://localhost:8080/api`

## 🔐 Authentication APIs

### Register
```http
POST /auth/register
Content-Type: application/json

{
  "name": "Nguyễn Văn A",
  "email": "user@example.com",
  "phone": "0123456789",
  "password": "password123"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "type": "Bearer",
  "id": 1,
  "name": "Nguyễn Văn A",
  "email": "user@example.com",
  "role": "USER"
}
```

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response: Same as Register
```

## 👕 Product APIs

### Get All Products
```http
GET /products

Response:
[
  {
    "id": 1,
    "name": "Áo Thun Nam Basic",
    "category": "Áo Nam",
    "price": 199000,
    "salePrice": 149000,
    "image": "https://...",
    "description": "Áo thun nam...",
    "stock": 50,
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "reviews": [...]
  }
]
```

### Get Product by ID
```http
GET /products/{id}
```

### Get Products by Category
```http
GET /products/category/Áo Nam
```

### Get Sale Products
```http
GET /products/sale
```

## 🛒 Order APIs (Authenticated)

### Create Order
```http
POST /orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Nguyễn Văn A",
  "phone": "0123456789",
  "email": "user@example.com",
  "address": "123 ABC Street",
  "note": "Giao giờ hành chính",
  "discountCode": "WELCOME2024",
  "items": [
    {
      "productId": 1,
      "productName": "Áo Thun Nam Basic",
      "productImage": "https://...",
      "selectedSize": "L",
      "price": 149000,
      "quantity": 2
    }
  ]
}

Response:
{
  "id": 1,
  "userId": 1,
  "customerName": "Nguyễn Văn A",
  "total": 268000,
  "status": "Đang xử lý",
  "createdAt": "2024-10-07T10:30:00"
}
```

### Get My Orders
```http
GET /orders/my-orders
Authorization: Bearer <token>
```

## ⭐ Review APIs

### Get Product Reviews
```http
GET /reviews/product/{productId}
```

### Create Review
```http
POST /reviews
Content-Type: application/json

{
  "productId": 1,
  "authorName": "Nguyễn Văn A",
  "rating": 5,
  "text": "Sản phẩm rất tốt!",
  "userId": 1
}
```

## 🎫 Discount Code APIs

### Get Available Codes
```http
GET /discount-codes/public/available?userId=1
```

### Validate Code
```http
POST /discount-codes/public/validate
Content-Type: application/json

{
  "code": "WELCOME2024",
  "orderTotal": 300000,
  "userId": 1
}

Response:
{
  "valid": true,
  "discountAmount": 30000
}
```

## 📧 Contact API

### Submit Contact Form
```http
POST /contact
Content-Type: application/json

{
  "name": "Nguyễn Văn A",
  "email": "user@example.com",
  "phone": "0123456789",
  "subject": "Hỏi về sản phẩm",
  "message": "Tôi muốn hỏi về..."
}
```

## 🔧 Admin APIs (Requires ADMIN role)

### Product Management

#### Create Product
```http
POST /admin/products
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "Áo Polo Nam",
  "category": "Áo Nam",
  "price": 299000,
  "image": "https://...",
  "description": "Áo polo cao cấp",
  "stock": 30,
  "sizes": ["S", "M", "L", "XL"]
}
```

#### Update Product
```http
PUT /admin/products/{id}
Authorization: Bearer <admin_token>
```

#### Delete Product
```http
DELETE /admin/products/{id}
Authorization: Bearer <admin_token>
```

#### Set Sale Price
```http
PATCH /admin/products/{id}/sale-price
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "salePrice": 239000
}
```

### Order Management

#### Get All Orders
```http
GET /admin/orders
Authorization: Bearer <admin_token>
```

#### Update Order Status
```http
PATCH /admin/orders/{id}/status
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "status": "Đã giao"
}
```

### User Management

#### Get All Users
```http
GET /admin/users
Authorization: Bearer <admin_token>
```

#### Delete User
```http
DELETE /admin/users/{id}
Authorization: Bearer <admin_token>
```

### Discount Code Management

#### Get All Codes
```http
GET /admin/discount-codes
Authorization: Bearer <admin_token>
```

#### Create Code
```http
POST /admin/discount-codes
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "code": "SUMMER2024",
  "discountType": "percentage",
  "discountValue": 15,
  "description": "Giảm 15% mùa hè",
  "minOrderAmount": 300000,
  "expiryDate": "2024-12-31",
  "forUserId": null,
  "isActive": true
}
```

#### Update Code
```http
PUT /admin/discount-codes/{id}
Authorization: Bearer <admin_token>
```

#### Delete Code
```http
DELETE /admin/discount-codes/{id}
Authorization: Bearer <admin_token>
```

### Contact Messages Management

#### Get All Messages
```http
GET /admin/contacts
Authorization: Bearer <admin_token>
```

#### Get Unread Count
```http
GET /admin/contacts/unread-count
Authorization: Bearer <admin_token>
```

#### Mark as Read
```http
PATCH /admin/contacts/{id}/read
Authorization: Bearer <admin_token>
```

#### Delete Message
```http
DELETE /admin/contacts/{id}
Authorization: Bearer <admin_token>
```

## ❌ Error Responses

### 400 Bad Request
```json
{
  "error": "Email already exists"
}
```

### 401 Unauthorized
```json
{
  "error": "Unauthorized"
}
```

### 404 Not Found
```json
{
  "error": "Product not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "An error occurred: ..."
}
```

## 📝 Notes

- Tất cả request body sử dụng JSON format
- Dates theo format ISO 8601: `2024-10-07T10:30:00`
- Giá tiền là số nguyên (VNĐ): `199000` = 199,000đ
- Sizes lưu dưới dạng array: `["S", "M", "L"]`

