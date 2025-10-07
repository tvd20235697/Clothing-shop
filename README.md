# Fashion Store - Website Bán Quần Áo

Một trang web bán quần áo hiện đại được xây dựng với ReactJS, có giao diện riêng cho User và Admin.

## ✨ Tính năng

### Giao diện User
- 🏠 **Trang chủ**: Hiển thị sản phẩm nổi bật, các tính năng của cửa hàng
- 🛍️ **Trang sản phẩm**: Xem danh sách sản phẩm, lọc theo danh mục, tìm kiếm
- 🛒 **Giỏ hàng**: Quản lý sản phẩm trong giỏ, điều chỉnh số lượng, đặt hàng
- 📱 **Responsive**: Giao diện thân thiện trên mọi thiết bị

### Giao diện Admin
- 📊 **Dashboard**: Thống kê tổng quan về sản phẩm, đơn hàng, doanh thu
- 📦 **Quản lý sản phẩm**: Thêm, sửa, xóa sản phẩm
- 📋 **Quản lý đơn hàng**: Xem chi tiết đơn hàng, cập nhật trạng thái

## 🚀 Cài đặt và Chạy

### Yêu cầu
- Node.js (phiên bản 14 trở lên)
- npm hoặc yarn

### Các bước cài đặt

1. Clone repository hoặc tải mã nguồn

2. Cài đặt dependencies:
```bash
npm install
```

3. Chạy ứng dụng ở chế độ development:
```bash
npm start
```

4. Mở trình duyệt và truy cập:
```
http://localhost:3000
```

## 🎨 Công nghệ sử dụng

- **ReactJS**: Framework chính
- **React Router**: Quản lý routing
- **Context API**: Quản lý state toàn cục
- **Lucide React**: Icon library
- **CSS3**: Styling với Flexbox và Grid

## 📱 Chức năng chính

### User
- Xem danh sách sản phẩm
- Lọc sản phẩm theo danh mục
- Tìm kiếm sản phẩm
- Thêm sản phẩm vào giỏ hàng
- Quản lý giỏ hàng (thêm, xóa, cập nhật số lượng)
- Đặt hàng với thông tin giao hàng

### Admin
- Xem thống kê tổng quan
- Quản lý sản phẩm (CRUD)
- Xem danh sách đơn hàng
- Cập nhật trạng thái đơn hàng
- Xem chi tiết đơn hàng

## 🔄 Chuyển đổi giữa User và Admin

Nhấn vào icon ở góc phải header để chuyển đổi giữa chế độ User và Admin.

## 📂 Cấu trúc thư mục

```
src/
├── components/
│   ├── Shared/          # Components dùng chung
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   └── ProductCard.js
│   ├── User/            # Components cho User
│   └── Admin/           # Components cho Admin
├── pages/
│   ├── User/            # Trang User
│   │   ├── Home.js
│   │   ├── Products.js
│   │   └── Cart.js
│   └── Admin/           # Trang Admin
│       ├── Dashboard.js
│       ├── ProductsManagement.js
│       └── OrdersManagement.js
├── context/
│   └── AppContext.js    # Context API
├── data/
│   └── products.js      # Dữ liệu mẫu
├── App.js               # Component chính
└── index.js             # Entry point
```

## 🎯 Các lệnh có sẵn

- `npm start`: Chạy ứng dụng ở chế độ development
- `npm run build`: Build ứng dụng cho production
- `npm test`: Chạy tests
- `npm run eject`: Eject cấu hình (không thể hoàn tác)

## 📝 Ghi chú

- Dữ liệu được lưu trong memory (Context API), sẽ mất khi refresh trang
- Để lưu trữ dữ liệu lâu dài, cần tích hợp backend hoặc localStorage
- Hình ảnh sản phẩm sử dụng từ Unsplash

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy tạo pull request hoặc báo cáo issue.

## 📄 License

MIT License

---

Được xây dựng với ❤️ bằng ReactJS