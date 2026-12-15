my-social-web — Social Web API
Backend REST API cho dự án my-social-web — nền tảng backend phục vụ các chức năng người dùng, xác thực, bài viết và bình luận. Dự án được xây dựng bằng TypeScript, Node.js và Express, sử dụng PostgreSQL để lưu trữ dữ liệu.

phiên bản full-stack phát triển từ dự án này: https://github.com/hntncb/social-web/
Tính năng
- Đăng ký và đăng nhập bằng username/password.
- Xác thực request bằng JSON Web Token (JWT).
- Mã hóa mật khẩu bằng bcrypt.
- Phân quyền admin và user; kiểm tra quyền sở hữu khi thao tác trên tài nguyên.
- Quản lý người dùng: xem, cập nhật thông tin, đổi mật khẩu và xóa tài khoản theo quyền.
- Quản lý bài viết: tạo, xem, cập nhật và xóa bài viết.
- Phân trang bài viết theo offset hoặc cursor.
- Quản lý bình luận: tạo bình luận, trả lời bình luận, xem theo bài viết/bình luận cha, chỉnh sửa và xóa.
- Kiểm tra dữ liệu đầu vào bằng Zod.
- Tài liệu API bằng Swagger UI.
- Logging bằng Pino và Pino HTTP.
- Unit test và integration test; integration test chạy với PostgreSQL riêng qua Docker Compose.
- Database migration được quản lý bằng dbmate.
Công nghệ
Công nghệ	Vai trò
Node.js 22+	Runtime
TypeScript	Ngôn ngữ và kiểm tra kiểu
Express 5	HTTP server và REST API
PostgreSQL 16	Cơ sở dữ liệu chính
Redis	Kết nối Redis qua cấu hình REDIS_URL
Zod 4	Validate dữ liệu đầu vào
JSON Web Token	Xác thực
bcrypt	Hash mật khẩu
Pino / pino-http	Logging
Swagger / OpenAPI	Tài liệu API
dbmate	Database migrations
Node.js Test Runner / Supertest	Kiểm thử
Docker Compose	Môi trường chạy và integration test
GitHub Actions	CI workflow
Cấu trúc dự án
.
├── src/
│   ├── config/             # Cấu hình ứng dụng và Swagger
│   ├── database/           # PostgreSQL pool và transaction
│   ├── features/
│   │   ├── auth/           # Đăng ký, đăng nhập
│   │   ├── users/          # Quản lý người dùng
│   │   ├── posts/          # Quản lý bài viết
│   │   └── comment/        # Quản lý bình luận và trả lời
│   ├── middlewares/        # Authentication, authorization, xử lý request
│   ├── test/
│   │   ├── unit/           # Unit tests
│   │   └── integration/    # Integration tests
│   ├── app.ts              # Khởi tạo Express app và routes
│   └── server.ts           # Khởi động HTTP server
├── db/
│   └── migrations/         # Các migration SQL
├── docker-compose.yml
├── Dockerfile
├── entrypoint.sh
├── .env.example
├── package.json
└── tsconfig.json
Yêu cầu
- Node.js 22 trở lên và npm.
- PostgreSQL 16.
- Docker Engine và Docker Compose plugin nếu muốn chạy database hoặc integration test bằng Docker.
Cài đặt và chạy local
1. Clone repository
git clone https://github.com/hntncb/my-social-web.git
cd my-social-web
2. Cài dependencies và cấu hình môi trường
npm install
cp .env.example .env
Điền các giá trị phù hợp vào .env. Không commit file .env hoặc thông tin bí mật lên Git.
3. Khởi động PostgreSQL
Nếu dùng Docker Compose:
docker compose up -d postgres
Nếu đã có PostgreSQL chạy sẵn, hãy cấu hình DATABASE_URL trỏ đến database đó.
4. Chạy migrations
npm run db:up
Có thể kiểm tra trạng thái migration bằng:
npm run db:status
5. Build và chạy API
npm run build
npm run dev
npm run dev hiện chạy mã đã biên dịch trong dist/; vì vậy cần build trước khi chạy. Khi triển khai production, dùng:
npm run build
npm start
Mặc định API sử dụng cổng 3000 nếu không cấu hình PORT khác. Swagger UI có tại /api; endpoint phiên bản có tại /version.
API
Các route được mount dưới tiền tố /v1:
Nhóm	Base path	Chức năng
Auth	/v1/auth	Đăng ký, đăng nhập
Users	/v1/users	Quản lý người dùng và mật khẩu
Posts	/v1/posts	CRUD bài viết, phân trang offset/cursor
Comments	/v1/comments	Bình luận, trả lời, cập nhật và xóa
Một số endpoint chính
Method	Endpoint	Mô tả
POST	/v1/auth/register	Đăng ký
POST	/v1/auth/login	Đăng nhập
GET	/v1/users	Danh sách người dùng (admin)
GET	/v1/users/:id	Xem người dùng (chủ tài khoản/admin)
PATCH	/v1/users/:id	Cập nhật thông tin (chủ tài khoản/admin)
PATCH	/v1/users/password/:id	Đổi mật khẩu (chủ tài khoản/admin)
DELETE	/v1/users/:id	Xóa người dùng (admin)
GET	/v1/posts	Danh sách bài viết theo cursor
GET	/v1/posts/page/:page	Danh sách bài viết theo trang
GET	/v1/posts/:id	Chi tiết bài viết
POST	/v1/posts	Tạo bài viết (đăng nhập)
PATCH	/v1/posts/:id	Cập nhật bài viết (chủ bài viết)
DELETE	/v1/posts/:id	Xóa bài viết (chủ bài viết/admin)
GET	/v1/comments	Danh sách bình luận
GET	/v1/comments/post/:postId	Bình luận theo bài viết
GET	/v1/comments/reply/:parentId	Trả lời theo bình luận cha
POST	/v1/comments/:postId	Tạo bình luận/trả lời (đăng nhập)
PATCH	/v1/comments/:id	Sửa bình luận (chủ bình luận)
DELETE	/v1/comments/:id	Xóa bình luận (chủ bình luận/admin)
Một số endpoint yêu cầu JWT Bearer token. Xem mô tả request, response, schema và security trong Swagger UI tại /api sau khi khởi động server.
Biến môi trường
Các biến có trong .env.example:
Biến	Ý nghĩa
PORT	Cổng HTTP của API; mặc định 3000 trong server
POSTGRES_USER	Tên user PostgreSQL dùng bởi Docker Compose
POSTGRES_PASSWORD	Mật khẩu PostgreSQL dùng bởi Docker Compose
POSTGRES_DB	Tên database dùng bởi Docker Compose
DATABASE_URL	Connection string PostgreSQL
REDIS_URL	Connection string Redis
JWT_SECRET	Secret dùng để ký/xác minh JWT
JWT_EXPIRES_IN	Thời hạn JWT
Ví dụ định dạng connection string PostgreSQL:
postgres://USER:PASSWORD@HOST:5432/DATABASE
Hãy sử dụng secret đủ mạnh cho JWT_SECRET và giữ các giá trị bí mật trong môi trường triển khai, không đưa vào source control.
Database migrations
Dùng các npm scripts đã khai báo trong package.json:
npm run db:up       # Áp dụng migrations chưa chạy
npm run db:down     # Rollback migration gần nhất
npm run db:status   # Xem trạng thái migrations
npm run db:new -- ten_migration
Migration nằm trong db/migrations/. Khi thay đổi schema, tạo migration mới thay vì chỉnh sửa migration đã được áp dụng ở môi trường dùng chung.
Kiểm thử
npm run test:unit                 # Build và chạy unit tests
npm run test:unit:watch           # Unit tests ở chế độ watch/debug
npm run test:integration          # Build và chạy integration tests bằng Docker Compose
npm run test:integration:debug    # Integration tests ở chế độ debug
npm test                          # Unit tests và integration tests
npm run test:coverage             # Chạy bộ test có coverage
Integration test sử dụng service PostgreSQL kiểm thử riêng (db-test) được khai báo trong docker-compose.yml; không dùng database phát triển làm database test.
Docker
Khởi động API và PostgreSQL:
docker compose up --build
Chạy integration test:
npm run test:integration
Các service và biến môi trường được định nghĩa trong docker-compose.yml. Hãy kiểm tra .env trước khi chạy.
CI
GitHub Actions workflow tại .github/workflows/test.yml được cấu hình chạy khi có push hoặc pull_request vào các nhánh main và dev. Workflow thiết lập Node.js 26 và chạy các bước kiểm tra được khai báo trong file workflow. Xem tab Actions của repository để kiểm tra trạng thái từng lần chạy.
