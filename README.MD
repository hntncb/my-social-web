# Social Web API

Backend REST API cho dự án **my-social-web** — nền tảng backend cung cấp các chức năng quản lý người dùng, xác thực, bài viết và bình luận.

Dự án được xây dựng bằng **TypeScript, Node.js và Express**, sử dụng **PostgreSQL** làm hệ quản trị cơ sở dữ liệu chính.

Phiên bản full-stack phát triển từ dự án này: [social-web](https://github.com/hntncb/social-web/).

---

## 1. Tính năng

- **Authentication**
  - Đăng ký và đăng nhập bằng username/password.
  - Xác thực request bằng JSON Web Token (JWT).
  - Mã hóa mật khẩu bằng bcrypt.

- **Authorization**
  - Phân quyền giữa admin và user.
  - Kiểm tra quyền sở hữu khi thao tác trên tài nguyên.

- **User Management**
  - Xem danh sách và thông tin người dùng.
  - Cập nhật thông tin cá nhân.
  - Thay đổi mật khẩu.
  - Xóa tài khoản theo quyền hạn.

- **Post Management**
  - Tạo, xem, cập nhật và xóa bài viết.
  - Hỗ trợ phân trang bằng offset và cursor.

- **Comment Management**
  - Tạo bình luận và trả lời bình luận.
  - Lấy danh sách bình luận theo bài viết.
  - Lấy danh sách trả lời theo bình luận cha.
  - Chỉnh sửa và xóa bình luận.

- **Validation & Documentation**
  - Kiểm tra dữ liệu đầu vào bằng Zod.
  - Tài liệu API bằng Swagger UI.

- **Logging & Testing**
  - Logging bằng Pino và Pino HTTP.
  - Unit test và integration test.
  - Integration test sử dụng PostgreSQL riêng thông qua Docker Compose.

- **Database & CI/CD**
  - Quản lý database migration bằng dbmate.
  - Tự động kiểm thử thông qua GitHub Actions.

---

## 2. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| Node.js 22+ | Runtime |
| TypeScript | Ngôn ngữ lập trình và kiểm tra kiểu |
| Express 5 | HTTP server và REST API |
| PostgreSQL 16 | Cơ sở dữ liệu chính |
| Redis | Kết nối Redis thông qua `REDIS_URL` |
| Zod 4 | Validate dữ liệu đầu vào |
| JSON Web Token | Xác thực người dùng |
| bcrypt | Mã hóa mật khẩu |
| Pino / pino-http | Logging |
| Swagger / OpenAPI | Tài liệu API |
| dbmate | Quản lý database migrations |
| Node.js Test Runner / Supertest | Kiểm thử |
| Docker Compose | Quản lý môi trường chạy và integration test |
| GitHub Actions | CI workflow |

---

## 3. Cấu trúc dự án

```text
.
├── src/
│   ├── config/                 # Cấu hình ứng dụng và Swagger
│   ├── database/               # PostgreSQL pool và transaction
│   ├── features/
│   │   ├── auth/               # Đăng ký và đăng nhập
│   │   ├── users/              # Quản lý người dùng
│   │   ├── posts/              # Quản lý bài viết
│   │   └── comment/            # Quản lý bình luận và trả lời
│   ├── middlewares/            # Authentication, authorization, request handling
│   ├── test/
│   │   ├── unit/               # Unit tests
│   │   └── integration/        # Integration tests
│   ├── app.ts                  # Khởi tạo Express app và routes
│   └── server.ts               # Khởi động HTTP server
├── db/
│   └── migrations/             # Các migration SQL
├── .github/
│   └── workflows/
│       └── test.yml            # GitHub Actions workflow
├── docker-compose.yml
├── Dockerfile
├── entrypoint.sh
├── .env.example
├── package.json
└── tsconfig.json
```

---

## 4. Yêu cầu hệ thống

Trước khi cài đặt, cần chuẩn bị:

- Node.js phiên bản 22 trở lên.
- npm.
- PostgreSQL 16.
- Docker Engine và Docker Compose plugin (nếu sử dụng Docker để chạy database hoặc integration test).

---

## 5. Cài đặt và chạy local

### Bước 1. Clone repository

```bash
git clone https://github.com/hntncb/my-social-web.git

cd my-social-web
```

### Bước 2. Cài đặt dependencies

```bash
npm install
```

Tạo file môi trường từ file mẫu:

```bash
cp .env.example .env
```

Cập nhật các giá trị phù hợp trong file `.env`.

**Lưu ý:** Không commit file `.env` hoặc các thông tin bí mật lên Git.

### Bước 3. Khởi động PostgreSQL

Nếu sử dụng Docker Compose:

```bash
docker compose up -d postgres
```

Nếu đã có PostgreSQL chạy sẵn, hãy cấu hình `DATABASE_URL` trong file `.env` để kết nối đến database đó.

### Bước 4. Chạy database migrations

Áp dụng các migration chưa được thực thi:

```bash
npm run db:up
```

Kiểm tra trạng thái migration:

```bash
npm run db:status
```

### Bước 5. Build và chạy API

Build project:

```bash
npm run build
```

Chạy ứng dụng ở môi trường development:

```bash
npm run dev
```

**Lưu ý:** Script `npm run dev` hiện chạy mã JavaScript đã được biên dịch trong thư mục `dist/`, vì vậy cần build project trước khi chạy.

Đối với môi trường production:

```bash
npm run build

npm start
```

Mặc định, API sử dụng cổng `3000` nếu không cấu hình biến môi trường `PORT`.

Sau khi khởi động thành công:

- Swagger UI: `http://localhost:3000/api`
- Version endpoint: `http://localhost:3000/version`

---

## 6. API Documentation

Tất cả API routes được mount dưới tiền tố `/v1`.

### API Routes

| Nhóm | Base path | Chức năng |
|---|---|---|
| Auth | `/v1/auth` | Đăng ký và đăng nhập |
| Users | `/v1/users` | Quản lý người dùng và mật khẩu |
| Posts | `/v1/posts` | CRUD bài viết và phân trang |
| Comments | `/v1/comments` | Quản lý bình luận và trả lời |

### Authentication

| Method | Endpoint | Mô tả |
|---|---|---|
| POST | `/v1/auth/register` | Đăng ký tài khoản |
| POST | `/v1/auth/login` | Đăng nhập |

### Users

| Method | Endpoint | Mô tả |
|---|---|---|
| GET | `/v1/users` | Lấy danh sách người dùng (admin) |
| GET | `/v1/users/:id` | Xem thông tin người dùng (chủ tài khoản/admin) |
| PATCH | `/v1/users/:id` | Cập nhật thông tin (chủ tài khoản/admin) |
| PATCH | `/v1/users/password/:id` | Đổi mật khẩu (chủ tài khoản/admin) |
| DELETE | `/v1/users/:id` | Xóa tài khoản (admin) |

### Posts

| Method | Endpoint | Mô tả |
|---|---|---|
| GET | `/v1/posts` | Lấy danh sách bài viết theo cursor |
| GET | `/v1/posts/page/:page` | Lấy danh sách bài viết theo trang |
| GET | `/v1/posts/:id` | Lấy chi tiết bài viết |
| POST | `/v1/posts` | Tạo bài viết (yêu cầu đăng nhập) |
| PATCH | `/v1/posts/:id` | Cập nhật bài viết (chủ bài viết) |
| DELETE | `/v1/posts/:id` | Xóa bài viết (chủ bài viết/admin) |

### Comments

| Method | Endpoint | Mô tả |
|---|---|---|
| GET | `/v1/comments` | Lấy danh sách bình luận |
| GET | `/v1/comments/post/:postId` | Lấy bình luận theo bài viết |
| GET | `/v1/comments/reply/:parentId` | Lấy trả lời theo bình luận cha |
| POST | `/v1/comments/:postId` | Tạo bình luận hoặc trả lời (yêu cầu đăng nhập) |
| PATCH | `/v1/comments/:id` | Chỉnh sửa bình luận (chủ bình luận) |
| DELETE | `/v1/comments/:id` | Xóa bình luận (chủ bình luận/admin) |

### API Authentication

Một số endpoint yêu cầu JWT Bearer Token.

Đối với các endpoint được bảo vệ, gửi token trong HTTP request header:

```http
Authorization: Bearer <your_access_token>
```

Để xem chi tiết request, response, schema validation và security requirements, truy cập Swagger UI:

```text
http://localhost:3000/api
```

---

## 7. Environment Variables

Các biến môi trường được khai báo trong file `.env.example`.

| Biến | Ý nghĩa |
|---|---|
| `PORT` | Cổng HTTP của API, mặc định là `3000` |
| `POSTGRES_USER` | Username PostgreSQL sử dụng bởi Docker Compose |
| `POSTGRES_PASSWORD` | Password PostgreSQL sử dụng bởi Docker Compose |
| `POSTGRES_DB` | Tên database PostgreSQL |
| `DATABASE_URL` | Connection string PostgreSQL |
| `REDIS_URL` | Connection string Redis |
| `JWT_SECRET` | Secret dùng để ký và xác minh JWT |
| `JWT_EXPIRES_IN` | Thời hạn hiệu lực của JWT |

Ví dụ định dạng `DATABASE_URL`:

```env
DATABASE_URL=postgres://USER:PASSWORD@HOST:5432/DATABASE
```

**Lưu ý bảo mật:**

- Sử dụng `JWT_SECRET` đủ mạnh và khó đoán.
- Không hardcode thông tin nhạy cảm trong source code.
- Không commit file `.env` lên repository.
- Sử dụng environment variables để quản lý secrets trong môi trường triển khai.

---

## 8. Database Migrations

Dự án sử dụng **dbmate** để quản lý database migrations.

Các npm scripts được khai báo trong `package.json`:

| Command | Chức năng |
|---|---|
| `npm run db:up` | Áp dụng các migration chưa chạy |
| `npm run db:down` | Rollback migration gần nhất |
| `npm run db:status` | Kiểm tra trạng thái migrations |
| `npm run db:new -- ten_migration` | Tạo migration mới |

Ví dụ:

```bash
npm run db:up

npm run db:status

npm run db:new -- create_posts_table
```

Các file migration được lưu tại:

```text
db/migrations/
```

Khi thay đổi database schema, hãy tạo migration mới thay vì chỉnh sửa những migration đã được áp dụng ở môi trường dùng chung.

---

## 9. Testing

Dự án sử dụng **Node.js Test Runner** và **Supertest** để kiểm thử.

Các npm scripts hỗ trợ:

| Command | Chức năng |
|---|---|
| `npm run test:unit` | Build và chạy unit tests |
| `npm run test:unit:watch` | Chạy unit tests ở chế độ watch/debug |
| `npm run test:integration` | Build và chạy integration tests bằng Docker Compose |
| `npm run test:integration:debug` | Chạy integration tests ở chế độ debug |
| `npm test` | Chạy unit tests và integration tests |
| `npm run test:coverage` | Chạy test kèm coverage |

### Unit Tests

Kiểm thử các thành phần riêng biệt của ứng dụng:

```bash
npm run test:unit
```

### Integration Tests

Chạy integration tests:

```bash
npm run test:integration
```

Integration tests sử dụng service PostgreSQL riêng (`db-test`) được khai báo trong `docker-compose.yml`.

Database kiểm thử được tách biệt với database development nhằm tránh ảnh hưởng đến dữ liệu phát triển.

---

## 10. Docker

Dự án hỗ trợ Docker Compose để khởi chạy API và PostgreSQL.

### Khởi động ứng dụng

```bash
docker compose up --build
```

### Chạy integration tests

```bash
npm run test:integration
```

Các service và biến môi trường được định nghĩa trong file:

```text
docker-compose.yml
```

Trước khi chạy, hãy kiểm tra cấu hình trong file `.env` để đảm bảo các service sử dụng đúng thông tin kết nối.

---

## 11. CI/CD

Dự án sử dụng **GitHub Actions** để tự động thực hiện các bước kiểm thử.

Workflow được cấu hình tại:

```text
.github/workflows/test.yml
```

Workflow được kích hoạt khi có:

- Push vào nhánh `main` hoặc `dev`.
- Pull request vào nhánh `main` hoặc `dev`.

Môi trường CI được cấu hình sử dụng **Node.js 26** và chạy các bước kiểm tra được khai báo trong workflow.

Có thể theo dõi trạng thái và kết quả từng lần chạy tại tab **Actions** của repository.

---

## 12. License

Thông tin giấy phép của dự án được quản lý trong repository.
