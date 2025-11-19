// Dữ liệu sản phẩm mẫu
export const products = [
  {
    id: 1,
    name: "Áo Thun Nam Basic",
    category: "Áo Nam",
    price: 199000,
    salePrice: 149000,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
    description: "Áo thun nam chất liệu cotton 100%, thoáng mát, form regular fit",
    stock: 50,
    sizes: ["S", "M", "L", "XL", "XXL"],
    reviews: [
      {
        rating: 5,
        text: "Chất vải rất tốt, mặc thoáng mát. Rất hài lòng với sản phẩm!",
        author: "Nguyễn Văn A",
        date: "2024-10-01T10:30:00.000Z"
      },
      {
        rating: 4,
        text: "Áo đẹp, form chuẩn. Giá cả hợp lý.",
        author: "Trần Thị B",
        date: "2024-09-28T15:20:00.000Z"
      }
    ]
  },
  {
    id: 2,
    name: "Áo Sơ Mi Trắng",
    category: "Áo Nam",
    price: 349000,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop",
    description: "Áo sơ mi trắng công sở, chất liệu cao cấp, dễ phối đồ",
    stock: 30,
    sizes: ["S", "M", "L", "XL"],
    reviews: [
      {
        rating: 5,
        text: "Áo sơ mi đẹp, chất vải mịn, mặc đi làm rất phù hợp!",
        author: "Lê Văn C",
        date: "2024-09-30T09:15:00.000Z"
      }
    ]
  },
  {
    id: 3,
    name: "Quần Jean Nam Slim Fit",
    category: "Quần Nam",
    price: 450000,
    salePrice: 359000,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop",
    description: "Quần jean nam form slim fit, chất denim cao cấp",
    stock: 40,
    sizes: ["28", "29", "30", "31", "32", "33", "34"],
    reviews: [
      {
        rating: 5,
        text: "Quần jean chất lượng tốt, form đẹp, ôm vừa vặn!",
        author: "Phạm Minh D",
        date: "2024-10-02T14:00:00.000Z"
      },
      {
        rating: 4,
        text: "Chất denim dày dặn, bền. Đáng tiền!",
        author: "Hoàng Văn E",
        date: "2024-09-25T11:30:00.000Z"
      },
      {
        rating: 5,
        text: "Mua lần 2 rồi, rất ưng ý!",
        author: "Đỗ Thị F",
        date: "2024-09-20T16:45:00.000Z"
      }
    ]
  },
  {
    id: 4,
    name: "Áo Khoác Hoodie",
    category: "Áo Nam",
    price: 550000,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
    description: "Áo khoác hoodie unisex, chất nỉ bông mềm mại",
    stock: 25,
    sizes: ["M", "L", "XL", "XXL"],
    reviews: [
      {
        rating: 5,
        text: "Áo hoodie chất nỉ mềm, ấm áp. Mặc rất thoải mái!",
        author: "Bùi Văn G",
        date: "2024-10-03T08:20:00.000Z"
      }
    ]
  },
  {
    id: 5,
    name: "Váy Maxi Nữ",
    category: "Váy Nữ",
    price: 399000,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
    description: "Váy maxi nữ dáng dài, phù hợp đi dự tiệc",
    stock: 20,
    sizes: ["S", "M", "L"],
    reviews: []
  },
  {
    id: 6,
    name: "Áo Thun Nữ Croptop",
    category: "Áo Nữ",
    price: 179000,
    salePrice: 129000,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=500&fit=crop",
    description: "Áo thun nữ form croptop, trẻ trung năng động",
    stock: 35,
    sizes: ["S", "M", "L"],
    reviews: [
      {
        rating: 4,
        text: "Áo đẹp, form xinh. Mình rất thích!",
        author: "Vũ Thị H",
        date: "2024-09-27T13:10:00.000Z"
      }
    ]
  },
  {
    id: 7,
    name: "Quần Short Kaki",
    category: "Quần Nam",
    price: 280000,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=500&fit=crop",
    description: "Quần short kaki nam, phù hợp mùa hè",
    stock: 45,
    sizes: ["28", "29", "30", "31", "32"],
    reviews: [
      {
        rating: 5,
        text: "Quần short chất kaki mát mẻ, mặc đi chơi rất thoải mái!",
        author: "Ngô Văn I",
        date: "2024-10-04T10:00:00.000Z"
      }
    ]
  },
  {
    id: 8,
    name: "Đầm Công Sở Nữ",
    category: "Váy Nữ",
    price: 520000,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=500&fit=crop",
    description: "Đầm công sở nữ thanh lịch, sang trọng",
    stock: 15,
    sizes: ["S", "M", "L", "XL"],
    reviews: [
      {
        rating: 5,
        text: "Đầm đẹp lắm, mặc đi làm rất sang trọng và lịch sự!",
        author: "Đinh Thị K",
        date: "2024-10-05T12:30:00.000Z"
      },
      {
        rating: 4,
        text: "Chất vải tốt, form đẹp. Đáng mua!",
        author: "Cao Thị L",
        date: "2024-09-29T17:00:00.000Z"
      }
    ]
  }
];

export const categories = [
  "Tất cả",
  "Áo Nam",
  "Quần Nam",
  "Áo Nữ",
  "Váy Nữ"
];

