# 📁 Fashion Store Backend - Project Structure

```
backend/
├── src/
│   └── main/
│       ├── java/
│       │   └── com/
│       │       └── fashionstore/
│       │           ├── ClothingApplication.java          # Main Spring Boot Application
│       │           │
│       │           ├── config/                           # Configuration Classes
│       │           │   ├── CorsConfig.java              # CORS configuration
│       │           │   └── SecurityConfig.java          # Spring Security config
│       │           │
│       │           ├── controller/                       # REST Controllers
│       │           │   ├── AuthController.java          # Login/Register APIs
│       │           │   ├── ProductController.java       # Product APIs
│       │           │   ├── OrderController.java         # Order APIs
│       │           │   ├── ReviewController.java        # Review APIs
│       │           │   ├── ContactController.java       # Contact form API
│       │           │   ├── DiscountCodeController.java  # Discount code APIs
│       │           │   └── AdminController.java         # Admin management APIs
│       │           │
│       │           ├── dto/                             # Data Transfer Objects
│       │           │   ├── AuthResponse.java           # Login/Register response
│       │           │   ├── LoginRequest.java           # Login request
│       │           │   ├── RegisterRequest.java        # Register request
│       │           │   ├── ProductDTO.java             # Product data transfer
│       │           │   ├── ReviewDTO.java              # Review data transfer
│       │           │   └── OrderRequest.java           # Order creation request
│       │           │
│       │           ├── entity/                          # JPA Entities (Database Models)
│       │           │   ├── User.java                   # User entity
│       │           │   ├── Product.java                # Product entity
│       │           │   ├── Order.java                  # Order entity
│       │           │   ├── OrderItem.java              # Order item entity
│       │           │   ├── Review.java                 # Review entity
│       │           │   ├── DiscountCode.java           # Discount code entity
│       │           │   └── ContactMessage.java         # Contact message entity
│       │           │
│       │           ├── repository/                      # JPA Repositories
│       │           │   ├── UserRepository.java
│       │           │   ├── ProductRepository.java
│       │           │   ├── OrderRepository.java
│       │           │   ├── ReviewRepository.java
│       │           │   ├── DiscountCodeRepository.java
│       │           │   └── ContactMessageRepository.java
│       │           │
│       │           ├── service/                         # Business Logic Services
│       │           │   ├── UserService.java
│       │           │   ├── ProductService.java
│       │           │   ├── OrderService.java
│       │           │   ├── ReviewService.java
│       │           │   ├── DiscountCodeService.java
│       │           │   └── ContactMessageService.java
│       │           │
│       │           ├── security/                        # Security & JWT
│       │           │   ├── JwtTokenProvider.java       # JWT token generation/validation
│       │           │   ├── JwtAuthenticationFilter.java # JWT filter
│       │           │   └── CustomUserDetailsService.java # User authentication service
│       │           │
│       │           └── exception/                       # Exception Handling
│       │               └── GlobalExceptionHandler.java  # Global error handler
│       │
│       └── resources/
│           └── application.properties                   # Application configuration
│
├── database/                                           # Database Scripts
│   ├── schema.sql                                     # Database schema creation
│   └── sample-data.sql                                # Sample data insertion
│
├── pom.xml                                            # Maven dependencies
├── .gitignore                                         # Git ignore file
├── README.md                                          # Project overview
├── SETUP_GUIDE.md                                     # Setup instructions
└── API_DOCUMENTATION.md                               # API endpoints documentation
```

## 🗂️ Database Schema

### Tables:
1. **users** - User accounts
2. **products** - Product catalog
3. **orders** - Customer orders
4. **order_items** - Order line items
5. **reviews** - Product reviews
6. **discount_codes** - Promotional codes
7. **contact_messages** - Contact form submissions

## 🔧 Key Features

### ✅ Implemented:
- User authentication & authorization (JWT)
- Product management (CRUD)
- Order processing
- Review system
- Discount code validation
- Contact form handling
- Admin dashboard APIs
- CORS configuration for React frontend
- Password encryption (BCrypt)
- Transaction management
- Exception handling

### 🔐 Security:
- JWT-based stateless authentication
- Role-based access control (USER/ADMIN)
- Password hashing
- Protected admin endpoints

### 🌐 CORS:
- Configured for `http://localhost:3000`
- Allows all HTTP methods
- Credentials enabled

## 🚀 Quick Start

1. Setup SQL Server database
2. Configure `application.properties`
3. Run: `mvn spring-boot:run`
4. API available at: `http://localhost:8080`

## 📊 API Categories

| Category | Endpoints | Auth Required |
|----------|-----------|---------------|
| Auth | 2 | No |
| Products | 4 | No |
| Orders | 2 | Yes |
| Reviews | 2 | No |
| Discount Codes | 2 | No |
| Contact | 1 | No |
| Admin - Products | 4 | Yes (ADMIN) |
| Admin - Orders | 2 | Yes (ADMIN) |
| Admin - Users | 2 | Yes (ADMIN) |
| Admin - Discounts | 4 | Yes (ADMIN) |
| Admin - Contacts | 4 | Yes (ADMIN) |

## 🎯 Next Steps for Integration

1. **Update Frontend API calls**: Thay thế local state bằng API calls
2. **Store JWT token**: LocalStorage hoặc Cookie
3. **Add axios/fetch**: Gọi backend APIs
4. **Handle authentication**: Redirect khi unauthorized
5. **Update forms**: Submit to backend thay vì local state

Total: **27 API endpoints** ready to use! 🎉

