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
- **Tailwind CSS** - Thiết kế giao diện
- **Axios** - Kết nối API

## Cấu trúc thư mục

### 📁 Backend

```
backend/
├── src/
│   ├── controllers/                  # Controller xử lý nghiệp vụ
│   │   ├── humanResources/           # adminController, employeeController, userController, permissionController
│   │   └── authJwtController.js      # Controller xử lý xác thực chung
│   ├── middleware/                   # Middleware xác thực, phân quyền, xử lý vai trò
│   │   ├── authJwtMiddleware.js
│   │   ├── checkRoleMiddleware.js
│   │   └── userMiddleware.js
│   ├── models/                       # Mongoose models được chia theo module
│   │   ├── humanResources/           # admin.model, user.model, employee.model, permissions.model
│   │   └── Schedule_Repair/          # appointment.model, trạng thái sửa chữa, thiết bị, dịch vụ...
│   ├── routes/                       # Định nghĩa các API route: adminRouter, userRouter, ...
│   ├── seeder/                       # Dữ liệu mẫu
│   ├── services/                     # Business logic và xử lý dữ liệu
│   └── utils/                        # Các hàm tiện ích: JWT, mã hoá mật khẩu, gửi mail...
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

## Yêu cầu hệ thống

- **Node.js** >= 16
- **MongoDB** Community Edition hoặc MongoDB Atlas
- **npm** hoặc **yarn**
- **Trình duyệt** hiện đại (Chrome, Firefox,...)
- **Hệ điều hành**: Windows / macOS / Linux

## Cài đặt dự án

### Cài đặt Backend

```bash
cd backend
npm install
npm start
```

### Cài đặt Frontend

```bash
cd frontend
npm install
npm run dev
```

## API ENDPOINTS

### 📂 NHÓM 1 – NHÂN SỰ

**Base URL:** `http://localhost:8000/v1`

#### 🔐 Authentication

| Method | Endpoint    | Description                       | Auth Required | Roles |
| ------ | ----------- | --------------------------------- | ------------- | ----- |
| POST   | /auth/login | Login để lấy access/refresh token | No            | -     |

#### 👤 Admin

| Method | Endpoint            | Description                 | Auth Required | Roles |
| ------ | ------------------- | --------------------------- | ------------- | ----- |
| POST   | /admin/register     | Đăng ký admin mới           | No            | -     |
| POST   | /admin/login        | Đăng nhập admin             | No            | -     |
| GET    | /admin              | Lấy danh sách admin         | Yes           | admin |
| GET    | /admin/:id          | Lấy thông tin admin theo ID | Yes           | admin |
| PUT    | /admin/:id          | Cập nhật thông tin admin    | Yes           | admin |
| DELETE | /admin/:id          | Xoá admin                   | Yes           | admin |
| PUT    | /admin/:id/password | Đổi mật khẩu admin          | Yes           | admin |

#### 👤 User

| Method | Endpoint           | Description                      | Auth Required | Roles      |
| ------ | ------------------ | -------------------------------- | ------------- | ---------- |
| POST   | /user/register     | Đăng ký người dùng mới           | No            | -          |
| POST   | /user/login        | Đăng nhập người dùng             | No            | -          |
| GET    | /user              | Lấy danh sách người dùng         | Yes           | admin      |
| GET    | /user/:id          | Lấy thông tin người dùng theo ID | Yes           | user/admin |
| PUT    | /user/:id          | Cập nhật người dùng              | Yes           | user/admin |
| DELETE | /user/:id          | Xoá người dùng                   | Yes           | admin      |
| PUT    | /user/:id/password | Đổi mật khẩu người dùng          | Yes           | user       |

#### 👨‍💼 Employee

| Method | Endpoint               | Description                     | Auth Required | Roles      |
| ------ | ---------------------- | ------------------------------- | ------------- | ---------- |
| POST   | /employee/add          | Thêm nhân viên                  | Yes           | admin      |
| POST   | /employee/login        | Đăng nhập nhân viên             | No            | -          |
| GET    | /employee              | Lấy danh sách nhân viên         | Yes           | admin      |
| GET    | /employee/:id          | Lấy thông tin nhân viên theo ID | Yes           | user/admin |
| PUT    | /employee/:id          | Cập nhật nhân viên              | Yes           | admin      |
| DELETE | /employee/:id          | Xoá nhân viên                   | Yes           | admin      |
| PUT    | /employee/:id/password | Đổi mật khẩu nhân viên          | Yes           | employee   |

#### 🛂 Permission

| Method | Endpoint               | Description            | Auth Required | Roles |
| ------ | ---------------------- | ---------------------- | ------------- | ----- |
| POST   | /permission/add        | Thêm phân quyền mới    | Yes           | admin |
| GET    | /permission            | Lấy toàn bộ phân quyền | Yes           | admin |
| PUT    | /permission/update/:id | Cập nhật phân quyền    | Yes           | admin |
| DELETE | /permission/delete/:id | Xoá phân quyền         | Yes           | admin |

📌 **Lưu ý:**

- Tất cả các API (trừ login/register) yêu cầu access token qua header Authorization.
- Một số API yêu cầu role cụ thể như `admin`.
- Trả về kết quả dạng JSON, có `message` và dữ liệu chi tiết hoặc lỗi.

## Chủ sở hữu dự án

- 👤 **Tên chủ sở hữu**: [Tên của bạn](https://github.com/MT-KS-04)
- 📧 **Email liên hệ**: [Email của bạn](https://github.com/MT-KS-04)
- 🔗 **GitHub**: [GitHub của bạn](https://github.com/MT-KS-04)
- 💼 **LinkedIn**: [LinkedIn của bạn](https://github.com/MT-KS-04)

## Đóng góp

Nếu bạn muốn đóng góp vào dự án, vui lòng tạo pull request hoặc mở issue mới để cùng thảo luận.

## Liên hệ

- 📧 Email: support@techmate.com
- 🌐 Website: [TechMate](https://github.com/MT-KS-04)

---

**© 2025 TechMate - Quản lý & đặt lịch sửa chữa thiết bị điện tử**
