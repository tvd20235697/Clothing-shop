# Fashion Store - Website Thương Mại Điện Tử Thời Trang

<!-- Badges -->
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-brightgreen?logo=spring)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-blue?logo=postgresql)
![Java](https://img.shields.io/badge/Java-17+-orange?logo=openjdk)
![JWT](https://img.shields.io/badge/JWT-Enabled-brightgreen)

---

## Mục lục

1. [Giới thiệu](#giới-thiệu)
2. [Tính năng](#tính-năng)
3. [Hình ảnh](#hình-ảnh)
4. [Cài đặt](#cài-đặt)
5. [Sử dụng](#sử-dụng)
6. [Đóng góp](#đóng-góp)
7. [FAQ & Khắc phục lỗi](#faq--khắc-phục-lỗi)
8. [Phụ thuộc](#phụ-thuộc)
9. [Hỗ trợ](#hỗ-trợ)
10. [Giấy phép](#giấy-phép)
11. [Lịch sử thay đổi](#lịch-sử-thay-đổi)
12. [Lỗi đã biết](#lỗi-đã-biết)
13. [Tham khảo](#tham-khảo)

---

## Giới thiệu

**Fashion Store** là một nền tảng thương mại điện tử (e-commerce) dành cho cửa hàng thời trang, cho phép khách hàng mua sắm quần áo trực tuyến với đầy đủ các chức năng từ duyệt sản phẩm, giỏ hàng, đặt hàng đến thanh toán và theo dõi đơn hàng. Hệ thống cũng tích hợp trò chuyện trực tiếp với quản trị viên và chatbot AI hỗ trợ tự động.

### Mục tiêu
- Cung cấp trải nghiệm mua sắm trực tuyến mượt mà cho khách hàng
- Quản lý sản phẩm, đơn hàng, khuyến mãi hiệu quả cho quản trị viên
- Tích hợp trí tuệ nhân tạo (AI chatbot) để hỗ trợ khách hàng 24/7
- Đóng góp tự động vào quỹ từ thiện từ mỗi đơn hàng

### Đặc điểm chính
- **Frontend**: React 19 với React Router, Chart.js cho biểu đồ thống kê
- **Backend**: Spring Boot 3.2.0 với JWT authentication và Lombok
- **Database**: PostgreSQL - lưu trữ sản phẩm, đơn hàng, người dùng, từ thiện
- **AI**: Google Gemini qua REST API cho chatbot
- **Security**: JWT token, BCrypt password hashing, Spring Security

---

## Project Structure

```
FashionStore/
├── backend/                          # Spring Boot API (Java 17+)
│   ├── pom.xml                      # Maven build config
│   └── src/main/
│       ├── java/com/fashionstore/
│       │   ├── ClothingApplication.java   # Main entry point
│       │   ├── config/                   # CORS & Security config
│       │   ├── controller/               # REST API endpoints
│       │   ├── dto/                      # Request/Response DTOs
│       │   ├── entity/                   # JPA entities
│       │   ├── exception/                # Global exception handler
│       │   ├── repository/               # JPA repositories
│       │   ├── security/                 # JWT filter & token provider
│       │   └── service/                 # Business logic
│       └── resources/
│           └── application.properties    # App configuration
│
├── frontend/                          # React Frontend (React 19)
│   ├── package.json                  # Dependencies & scripts
│   ├── public/                       # Static assets (favicon, index.html)
│   └── src/
│       ├── index.js                  # React entry point
│       ├── index.css                 # Base styles
│       ├── App.js                    # Router & page routing
│       ├── App.css                   # Global styles
│       ├── context/
│       │   └── AppContext.js        # Global state (auth, cart, user)
│       ├── components/
│       │   ├── Shared/              # Header, Footer, ProductCard
│       │   └── User/               # Chatbot component
│       ├── pages/
│       │   ├── Admin/              # Admin dashboard pages
│       │   └── User/              # Customer-facing pages
│       └── services/              # API service modules (axios)
│
├── README.md
└── LICENSE
```

---

## Tính năng

### Khách hàng
- Trang chủ với sản phẩm nổi bật và khuyến mãi
- Duyệt và tìm kiếm sản phẩm theo danh mục, giá
- Chi tiết sản phẩm với đánh giá, chọn size
- Giỏ hàng: thêm, sửa, xóa sản phẩm
- Mã giảm giá khi thanh toán
- Đặt hàng với nhiều phương thức vận chuyển
- Lịch sử và theo dõi đơn hàng
- Tài khoản cá nhân: thông tin, đổi mật khẩu
- Quên mật khẩu qua email
- Trò chuyện trực tiếp với quản trị viên
- Chatbot AI (Gemini) trả lời tự động về sản phẩm, khuyến mãi, giao hàng
- Quỹ từ thiện: đóng góp 5% mỗi đơn hàng
- Trang liên hệ gửi tin nhắn

### Quản trị viên
- Dashboard với biểu đồ thống kê doanh thu, đơn hàng
- Quản lý sản phẩm (CRUD): thêm, sửa, xóa, cập nhật tồn kho
- Quản lý đơn hàng: xem, cập nhật trạng thái giao hàng
- Quản lý người dùng: xem, khóa tài khoản
- Quản lý mã giảm giá và khuyến mãi
- Quản lý tin nhắn liên hệ từ khách hàng
- Quản lý hệ thống chat với khách hàng
- Báo cáo quỹ từ thiện theo tháng

---

## Hình ảnh

> **Trang chủ (Home)**
>
> Giao diện trang chủ hiển thị sản phẩm nổi bật, banner khuyến mãi và danh mục sản phẩm.

> **Trang sản phẩm (Products)**
>
> Danh sách sản phẩm với bộ lọc theo danh mục, khoảng giá và tìm kiếm.

> **Giỏ hàng (Cart)**
>
> Trang giỏ hàng với danh sách sản phẩm đã chọn, áp dụng mã giảm giá và tính tổng tiền.

> **Dashboard Quản trị (Admin Dashboard)**
>
> Giao diện quản trị với biểu đồ thống kê doanh thu, đơn hàng và quản lý sản phẩm.

> **Chatbot AI**
>
> Chatbot tích hợp Google Gemini trả lời tự động các câu hỏi về sản phẩm và dịch vụ.

> **Quỹ từ thiện (Charity Fund)**
>
> Trang hiển thị tổng quan quỹ từ thiện với biểu đồ đóng góp theo tháng.

*(Thêm ảnh chụp màn hình vào thư mục `/docs/screenshots/` và cập nhật đường dẫn tại đây)*

---

## Cài đặt

### Yêu cầu hệ thống

| Phần mềm       | Phiên bản tối thiểu |
|----------------|---------------------|
| Java (JDK)     | 17+                 |
| Node.js        | 18+ (LTS)          |
| PostgreSQL     | 14+                 |
| Maven          | 3.6+                |
| Hệ điều hành  | Windows 10+, macOS, Linux |

### Bước 1: Cài đặt PostgreSQL

Tải và cài đặt PostgreSQL từ https://www.postgresql.org/download/

Sau khi cài đặt, mở `psql` hoặc pgAdmin và chạy:

```sql
-- Tạo database
CREATE DATABASE fashionstore;

-- Tạo user (nếu chưa có)
CREATE USER postgres WITH PASSWORD 'postgres';

-- Cấp quyền
GRANT ALL PRIVILEGES ON DATABASE fashionstore TO postgres;
```

### Bước 2: Cài đặt Backend

```bash
# Di chuyển vào thư mục backend
cd backend

# Cài đặt dependencies và build
mvn clean install

# Chạy ứng dụng
mvn spring-boot:run
```

Backend sẽ chạy tại **http://localhost:8080**.

> **Lưu ý cho Java 24+**: Nếu dùng Java 24 trở lên, set biến môi trường trước khi chạy:
> ```powershell
> $env:MAVEN_OPTS = "-XX:+EnableDynamicAgentLoading --add-opens=jdk.compiler/com.sun.tools.javac.api=ALL-UNNAMED --add-opens=jdk.compiler/com.sun.tools.javac.code=ALL-UNNAMED ..."
> mvn spring-boot:run
> ```
> Hoặc sử dụng Java 17/21 để tương thích tốt nhất với Lombok.

### Bước 3: Cài đặt Frontend

```bash
# Mở terminal mới, di chuyển vào thư mục frontend
cd frontend

# Cài đặt dependencies
npm install

# Chạy ứng dụng
npm start
```

Frontend sẽ chạy tại **http://localhost:3000**.

### Thiết lập ban đầu

1. Truy cập **http://localhost:3000**
2. Đăng ký tài khoản người dùng mới
3. Truy cập database và nâng cấp tài khoản thành ADMIN:

```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'email-cua-ban@example.com';
```

4. Đăng nhập với tài khoản admin để truy cập trang quản trị tại **http://localhost:3000/admin**

### Cấu hình môi trường

#### Backend (`backend/src/main/resources/application.properties`)

| Property                          | Mô tả                               | Mặc định                                      |
|------------------------------------|--------------------------------------|-----------------------------------------------|
| `spring.datasource.url`            | JDBC connection URL                  | `jdbc:postgresql://localhost:5432/fashionstore` |
| `spring.datasource.username`       | Tên đăng nhập database              | `postgres`                                    |
| `spring.datasource.password`        | Mật khẩu database                   | `postgres`                                    |
| `jwt.secret`                       | Khóa ký JWT (tối thiểu 512-bit)     | *(thay đổi trong production)*                 |
| `jwt.expiration`                   | Thời gian hết hạn token (ms)        | `86400000` (24 giờ)                          |
| `gemini.api.key`                   | API key Google Gemini                | *(lấy từ Google AI Studio)*                   |
| `spring.mail.*`                    | Cấu hình SMTP email                 | Gmail SMTP                                    |

#### Frontend (`frontend/src/services/api.js`)

```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

---

## Sử dụng

### Với khách hàng

1. **Đăng ký / Đăng nhập**: Tạo tài khoản hoặc đăng nhập để mua sắm
2. **Duyệt sản phẩm**: Xem sản phẩm theo danh mục, tìm kiếm, lọc theo giá
3. **Xem chi tiết**: Chọn size, xem đánh giá từ khách hàng khác
4. **Thêm vào giỏ**: Chọn sản phẩm và thêm vào giỏ hàng
5. **Thanh toán**: Áp dụng mã giảm giá (nếu có), điền thông tin giao hàng
6. **Theo dõi đơn**: Xem trạng thái đơn hàng trong lịch sử
7. **Chat hỗ trợ**: Trò chuyện với admin hoặc hỏi chatbot AI
8. **Liên hệ**: Gửi tin nhắn liên hệ qua trang Contact

### Với Quản trị viên

1. **Dashboard**: Xem tổng quan doanh thu, đơn hàng, sản phẩm
2. **Sản phẩm**: Thêm sản phẩm mới với hình ảnh, giá, tồn kho, sizes
3. **Đơn hàng**: Cập nhật trạng thái từ "Chờ xác nhận" → "Đang giao" → "Đã giao hàng"
4. **Người dùng**: Xem danh sách khách hàng
5. **Khuyến mãi**: Tạo mã giảm giá theo % hoặc số tiền cố định
6. **Tin nhắn**: Đọc và trả lời tin nhắn liên hệ từ khách
7. **Chat**: Trả lời tin nhắn chat từ khách hàng
8. **Quỹ từ thiện**: Xem báo cáo chi tiết theo tháng

### Ví dụ API

#### Đăng ký người dùng
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Nguyễn Văn A","email":"user@example.com","password":"password123","phone":"0901234567"}'
```

#### Đăng nhập
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

#### Lấy danh sách sản phẩm
```bash
curl http://localhost:8080/api/products
```

#### Tạo đơn hàng (yêu cầu JWT token)
```bash
curl -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-jwt-token>" \
  -d '{"userId":1,"items":[...],"discountCode":"WELCOME2024"}'
```

---

## Đóng góp

Chúng tôi rất hoan nghênh mọi đóng góp từ cộng đồng!

### Điều kiện được chấp nhận

- **Bug fixes**: Báo cáo và sửa lỗi rõ ràng, kèm test case
- **Tính năng mới**: Thảo luận trước qua issue/pull request trước khi bắt đầu
- **Cải thiện documentation**: Sửa lỗi chính tả, cập nhật hướng dẫn
- **Performance**: Tối ưu hóa query, render, bundle size
- **Security**: Báo cáo lỗ hổng bảo mật riêng tư (không public)

### Quy tắc đóng góp

1. **Fork repository** và tạo nhánh mới cho mỗi tính năng/sửa lỗi
2. Viết **commit message rõ ràng** theo format: `[type]: mô tả`
   - `feat:` tính năng mới
   - `fix:` sửa lỗi
   - `docs:` tài liệu
   - `refactor:` tái cấu trúc code
   - `test:` thêm/bổ sung test
3. Đảm bảo code **pass tất cả tests** hiện có
4. Cập nhật **documentation** nếu thay đổi API hoặc cấu hình
5. Pull request phải có **mô tả chi tiết** về thay đổi

### Không được chấp nhận

- Spam, quảng cáo hoặc nội dung không liên quan
- Thay đổi kiến trúc lớn mà không thảo luận trước
- Commit trực tiếp vào nhánh `main`
- Bỏ qua review code

---

## FAQ & Khắc phục lỗi

### Lỗi kết nối PostgreSQL

**Mã lỗi**: `FATAL: password authentication failed for user "postgres"`

**Nguyên nhân**: Sai mật khẩu PostgreSQL hoặc PostgreSQL chưa được cấu hình.

**Giải pháp**:
```sql
-- Đặt lại mật khẩu postgres
ALTER USER postgres WITH PASSWORD 'postgres';

-- Hoặc tạo user mới
CREATE USER myuser WITH PASSWORD 'mypassword';
GRANT ALL PRIVILEGES ON DATABASE fashionstore TO myuser;
```
Sau đó cập nhật `spring.datasource.username` và `spring.datasource.password` trong `application.properties`.

---

### Lombok không hoạt động với Java 24+

**Mã lỗi**: `error: cannot find symbol` trên các method như `getId()`, `setName()`

**Nguyên nhân**: Java 24 có strict module restrictions chặn Lombok annotation processor.

**Giải pháp** (chọn 1 trong 2):
1. **Dùng Java 17 hoặc 21** (khuyến nghị):
   ```powershell
   # Kiểm tra Java version
   java -version
   
   # Đổi JAVA_HOME sang Java 17/21 nếu có
   $env:JAVA_HOME = "C:\Program Files\Java\jdk-17"
   ```
2. **Set JVM args** khi chạy Maven:
   ```powershell
   $env:MAVEN_OPTS = "-XX:+EnableDynamicAgentLoading --add-opens=jdk.compiler/com.sun.tools.javac.api=ALL-UNNAMED --add-opens=jdk.compiler/com.sun.tools.javac.code=ALL-UNNAMED ..."
   mvn spring-boot:run
   ```

---

### CORS errors khi gọi API

**Mã lỗi**: `Access to fetch at 'http://localhost:8080' from origin 'http://localhost:3000' has been blocked by CORS policy`

**Nguyên nhân**: Backend chặn request từ origin không được cho phép.

**Giải pháp**: Cập nhật `CorsConfig.java` trong backend:
```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("http://localhost:3000") // đổi port nếu cần
            .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
            .allowedHeaders("*");
    }
}
```

---

### Frontend không compile được

**Mã lỗi**: `Module not found: Error: Can't resolve '../../data/products'`

**Nguyên nhân**: File đã bị xóa hoặc đường dẫn sai.

**Giải pháp**:
```bash
# Kiểm tra file có tồn tại không
dir src\data\products.js

# Tạo lại file nếu thiếu
New-Item -Path "src\data\products.js" -ItemType File
# Thêm nội dung: export const categories = ['Tất cả', 'Áo Nam', 'Áo Nữ', 'Quần Nam', 'Quần Nữ', 'Váy Nữ'];
```

---

### Port 3000 hoặc 8080 đã bị chiếm

**Nguyên nhân**: Một process khác đang sử dụng port.

**Giải pháp**:
```powershell
# Tìm process sử dụng port 3000
Get-NetTCPConnection -LocalPort 3000

# Kill process
Stop-Process -Id <PID> -Force
```

---

### Không nhận email khi reset password

**Nguyên nhân**: Gmail yêu cầu App Password thay vì mật khẩu thường.

**Giải pháp**:
1. Truy cập https://myaccount.google.com/apppasswords
2. Tạo App Password mới (16 ký tự)
3. Cập nhật `spring.mail.password` trong `application.properties` bằng App Password

---

## Phụ thuộc

### Frontend (package.json)

| Package                  | Phiên bản  | Mô tả                          |
|--------------------------|------------|--------------------------------|
| `react`                  | ^19.2.0    | Thư viện UI chính              |
| `react-dom`              | ^19.2.0    | React DOM renderer             |
| `react-router-dom`       | ^7.9.3     | Điều hướng / routing           |
| `react-scripts`          | 5.0.1      | Scripts build và dev server    |
| `axios`                  | ^1.12.2    | HTTP client cho API calls      |
| `chart.js`              | ^4.5.0     | Thư viện biểu đồ              |
| `react-chartjs-2`        | ^5.3.0     | React wrapper cho Chart.js    |
| `lucide-react`           | ^0.544.0   | Icons                          |
| `@testing-library/*`     | ^16.3.0    | Testing utilities              |

### Backend (pom.xml)

| Dependency                          | Phiên bản  | Mô tả                          |
|--------------------------------------|------------|--------------------------------|
| `spring-boot-starter-web`             | 3.2.0      | REST API, MVC                  |
| `spring-boot-starter-data-jpa`        | 3.2.0      | JPA, Hibernate ORM             |
| `spring-boot-starter-security`        | 3.2.0      | Authentication, Authorization   |
| `spring-boot-starter-validation`      | 3.2.0      | Bean validation                |
| `spring-boot-starter-mail`            | 3.2.0      | Email sending                  |
| `postgresql`                        | 42.6.0     | PostgreSQL JDBC driver         |
| `jjwt-api` / `jjwt-impl` / `jjwt-jackson` | 0.12.3 | JWT token generation/parsing |
| `lombok`                            | 1.18.30    | Boilerplate reduction          |
| `jackson-databind`                   | (built-in)  | JSON processing                |

---

## Hỗ trợ

Nếu bạn gặp vấn đề hoặc có câu hỏi:

- **Email**: tranvanduy2k5gtc@gmail.com
- **Hotline**: 0969272243
- **Địa chỉ**: Đại học Bách Khoa Hà Nội

Thời gian hỗ trợ: **8:00 - 22:00** hàng ngày.

---

## Giấy phép

Dự án này được phân phối theo **MIT License**.

Bạn có thể tự do sử dụng, sửa đổi và phân phối dự án cho mục đích cá nhân hoặc thương mại với điều kiện giữ nguyên thông báo bản quyền.

Xem file `LICENSE` để biết thêm chi tiết.

---

## Lịch sử thay đổi

### v1.0.0 (2026-05-31)
- Chuyển đổi database từ SQL Server sang PostgreSQL
- Tái cấu trúc project, xóa file không cần thiết
- Viết README.md đầy đủ
- Cập nhật entity files tương thích PostgreSQL (NVARCHAR → TEXT)

### v0.9.0 (2026-05)
- Hoàn thành tính năng chatbot AI với Google Gemini
- Hoàn thành hệ thống quỹ từ thiện (5% mỗi đơn hàng)
- Thêm trang dashboard quản trị với biểu đồ Chart.js

### v0.8.0 (2026-04)
- Tích hợp hệ thống chat real-time giữa khách hàng và admin
- Thêm tính năng đánh giá sản phẩm

### v0.7.0 (2026-03)
- Hoàn thành chức năng đặt hàng với mã giảm giá
- Thêm lịch sử đơn hàng và theo dõi trạng thái

### v0.5.0 (2026-02)
- Khởi tạo project React + Spring Boot
- Hoàn thành trang chủ, sản phẩm, giỏ hàng
- Authentication với JWT

---

## Lỗi đã biết

| #   | Lỗi                                                                 | Mức độ | Trạng thái   | Ghi chú                                      |
|-----|---------------------------------------------------------------------|--------|--------------|----------------------------------------------|
| 1   | Lombok annotation processor có thể lỗi với Java 24+                 | Cao    | Đã biết      | Khuyến nghị dùng Java 17/21                |
| 2   | `spring.jpa.open-in-view` gây warning trong Hibernate                | Thấp   | Đã biết      | Không ảnh hưởng chức năng, có thể tắt      |
| 3   | JWT token không tự refresh khi hết hạn                             | Trung bình | Chưa sửa | Cần implement token refresh mechanism     |
| 4   | Không hỗ trợ thanh toán trực tuyến (chỉ COD)                      | Trung bình | Theo thiết kế | Tích hợp payment gateway trong tương lai |
| 5   | Email reset password yêu cầu Gmail App Password                    | Thấp   | Đã biết      | Tài liệu trong phần FAQ                     |

---

## Tham khảo

- **Spring Boot Documentation**: https://spring.io/projects/spring-boot
- **React Documentation**: https://react.dev
- **PostgreSQL Documentation**: https://www.postgresql.org/docs/
- **JWT (jjwt)**: https://github.com/jwtk/jjwt
- **Google Gemini API**: https://ai.google.dev/
- **Chart.js**: https://www.chartjs.org/
- **Lucide Icons**: https://lucide.dev/
- **Bcrypt Password Hashing**: https://en.wikipedia.org/wiki/Bcrypt

---

## Công nghệ sử dụng

Dự án sử dụng các công nghệ mã nguồn mở sau:

- [React](https://react.dev) - UI library
- [Spring Boot](https://spring.io) - Java backend framework
- [PostgreSQL](https://www.postgresql.org) - Relational database
- [Hibernate](https://hibernate.org) - ORM framework
- [Google Gemini](https://ai.google.dev) - AI/ML platform
- [Chart.js](https://www.chartjs.org) - Data visualization
- [JWT](https://jwt.io) - Token-based authentication
- [Lombok](https://projectlombok.org) - Java annotation library
