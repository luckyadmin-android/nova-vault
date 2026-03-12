# 💎 NOVA Vault - Quản Lý Kho Hàng Cao Cấp

**NOVA Vault** là một ứng dụng web độc lập, đẳng cấp được thiết kế để quản lý kho hàng một cách chuyên nghiệp. Ứng dụng sở hữu phong cách thiết kế sang trọng, khả năng tích hợp mạnh mẽ với cơ sở dữ liệu PostgreSQL cục bộ và triển khai dễ dàng thông qua Docker.

## 🤝 Sự Kết Hợp Giữa Con Người & AI

Dự án này là minh chứng cho sức mạnh của sự phối hợp giữa con người và máy móc. Nó được đồng sáng tạo thông qua một mối quan hệ đối tác năng động:

- **Con Người (Người Tầm Nhìn)**: Dẫn dắt chiến lược dự án, xác định logic kinh doanh và thực hiện kiểm soát chất lượng quan trọng trên các tình huống thực tế.
- **Antigravity (Kiến Trúc Sư AI)**: Thiết kế kiến trúc hệ thống, triển khai giao diện UI/UX sang trọng và xử lý các cấu hình hạ tầng phức tạp (PostgreSQL & Docker).

Cùng nhau, chúng tôi đã xây dựng một hệ thống kết hợp trực giác và định hướng sáng tạo của con người với tốc độ và độ chính xác của AI.

## 🚀 Vấn Đề & Giải Pháp

### Vấn Đề
Các phần mềm quản lý kho truyền thống thường lộn xộn, thiếu cảm hứng về mặt thị giác và quá phức tạp đối với các bộ sưu tập sản phẩm cao cấp quy mô vừa và nhỏ. Người dùng thường gặp khó khăn với:
- **Thẩm Mỹ Kém**: Giao diện trông giống như các bảng tính từ thập niên 90.
- **Thiết Lập Phức Tạp**: Khó khăn trong việc kết nối cơ sở dữ liệu cục bộ với các ứng dụng chạy trong container.
- **CRUD Thiếu Linh Hoạt**: Các hệ thống cứng nhắc không cho phép quản lý "tức thời" một cách dễ dàng.

### Giải Pháp: NOVA Vault
**NOVA Vault** giải quyết những điểm yếu này bằng cách cung cấp:
- **Giao Diện Luxury**: Giao diện theo phong cách "Glassmorphism" và tông màu "Gold" giúp việc quản lý kho trở thành một trải nghiệm đẳng cấp.
- **Tích Hợp DB Cục Bộ**: Kết nối thông minh với bản cài đặt PostgreSQL vật lý của bạn thông qua mạng Docker.
- **CRUD Năng Động**: Hệ thống quản lý dựa trên các cửa sổ Modal phản hồi nhanh (Thêm, Đọc, Sửa, Xóa) giúp cập nhật số liệu thống kê theo thời gian thực.

## 🛠 Công Nghệ Sử Dụng
- **Frontend**: HTML5, CSS3 (Luxury Aesthetics), Javascript (ES6+)
- **Backend**: Node.js & Express
- **Database**: PostgreSQL Cục bộ
- **DevOps**: Docker & Docker Compose

## 🏁 Bắt Đầu

### Yêu Cầu Hệ Thống
- Đã cài đặt Docker & Docker Compose.
- PostgreSQL đang chạy cục bộ trên máy tính của bạn.

### Cài Đặt
1. Clone repository: `git clone https://github.com/your-username/nova-vault.git`
2. Cấu hình tệp `.env` với thông tin đăng nhập database cục bộ của bạn.
3. Build và khởi chạy:
   ```bash
   docker-compose up -d --build
   ```
4. Truy cập kho lưu trữ: `http://localhost:3001`

---
*Được tạo ra với sự tâm huyết của Con Người & Antigravity.*
