# TechMate - Hệ thống quản lý & đặt lịch sửa chữa thiết bị điện tử

## Giới thiệu

TechMate là một hệ thống quản lý và đặt lịch sửa chữa thiết bị điện tử. Hệ thống này giúp người dùng có thể dễ dàng đăng ký lịch sửa chữa, theo dõi tình trạng thiết bị và quản lý dịch vụ sửa chữa một cách hiệu quả.

## Tính năng chính

- 📌 **Quản lý tài khoản người dùng**: Đăng ký, đăng nhập, phân quyền khách hàng và nhân viên.
- 🛠 **Quản lý lịch sửa chữa**: Khách hàng có thể đặt lịch sửa chữa trực tuyến.
- 📋 **Quản lý thiết bị**: Theo dõi tình trạng thiết bị và lịch sử sửa chữa.
- 💰 **Thanh toán và báo giá**: Hỗ trợ báo giá trước và các phương thức thanh toán.
- 📊 **Báo cáo và thống kê**: Theo dõi doanh thu, số lượng khách hàng và thiết bị sửa chữa.
- 🔔 **Thông báo tự động**: Gửi thông báo qua email hoặc SMS về tình trạng sửa chữa.

## Công nghệ sử dụng

### Backend

- **Node.js** (Express.js) - API Backend
- **MongoDB** - Cơ sở dữ liệu NoSQL
- **Mongoose** - ORM cho MongoDB
- **JWT** - Xác thực người dùng
- **Nodemailer** - Gửi email thông báo
- **Cloudinary** - Lưu trữ hình ảnh thiết bị

### Frontend

- **React.js** + **Vite** - Framework UI hiện đại
- **Tailwind CSS & SCSS** - Thiết kế giao diện
- **Axios** - Kết nối API

## Cấu trúc thư mục

### 📁 Backend

```
backend/
├── src/
│   ├── controllers/    # Xử lý các logic chính cho từng thực thể (admin, user, employee,...)
│   ├── middleware/     # Xử lý các middleware như xác thực, lỗi,...
│   ├── models/         # Định nghĩa schema cho MongoDB
│   ├── routes/         # Định tuyến các API
│   ├── seeder/         # Dữ liệu mẫu
│   ├── services/       # Business logic
│   ├── utils/          # Các hàm tiện ích: JWT, mã hóa,...
├── .env
├── index.js
├── package.json
```

### 📁 Frontend

```
frontend/
├── node_modules/
├── public/             # Tệp tĩnh (favicon, ảnh,...)
├── src/                # Source chính React app
├── .gitignore
├── index.html
├── vite.config.js
├── package.json
```

## Cách cài đặt và chạy dự án

### Yêu cầu hệ thống

- **Node.js** >= 16
- **MongoDB** Community Edition hoặc Atlas
- **Trình quản lý gói**: npm hoặc yarn
- **Trình duyệt hiện đại**: Chrome, Firefox,...
- **Hệ điều hành đề xuất**: Windows, macOS hoặc Linux

### Cài đặt Backend

```sh
cd backend
npm install
npm start
```

### Cài đặt Frontend

```sh
cd frontend
npm install
npm run dev
```

## API Endpoints (Đang cập nhật...)

Hiện tại API đang được cập nhật lại để phù hợp với cấu trúc mới của dự án.

## Chủ sở hữu dự án

- 👤 **Tên chủ sở hữu**: [Tên của bạn]
- 📧 **Email liên hệ**: [Email của bạn]
- 🔗 **GitHub**: [GitHub của bạn]
- 💼 **LinkedIn**: [LinkedIn của bạn]

## Đóng góp

Nếu bạn muốn đóng góp vào dự án, vui lòng tạo pull request hoặc mở issue mới để cùng thảo luận.

## Liên hệ

- 📧 Email: ktomis2004@gmail.com
- 🌐 Website: [TechMate]()

---

**© 2025 TechMate - Quản lý & đặt lịch sửa chữa thiết bị điện tử**
