# DevOps Project — Task Manager App

## Thông tin sinh viên
- **Họ tên:** Nguyễn Văn A
- **MSSV:** 2251012345
- **Lớp:** DCCTCLC67

## Mô tả ứng dụng
Ứng dụng quản lý công việc (Task Manager) – gồm Backend (Node.js/Express), Frontend (HTML/CSS/JS + Nginx), Database (MongoDB), triển khai bằng Docker Compose.

## Stack
- Backend : Node.js 20 + Express
- Frontend : HTML + Vanilla CSS + JS + Nginx
- Database : MongoDB 7

## Cách chạy

### Bằng Docker Compose (khuyến nghị)
```bash
docker compose up -d --build
```
Truy cập: http://localhost

### Chạy backend local (dev)
```bash
cd backend
cp .env.example .env   # chỉnh DB_URL nếu cần
npm install
npm run dev
```

## API Endpoints
| Method | Endpoint         | Mô tả               |
|--------|------------------|---------------------|
| GET    | /health          | Health check        |
| GET    | /about           | Thông tin sinh viên |
| GET    | /api/tasks       | Lấy danh sách task  |
| POST   | /api/tasks       | Tạo task mới        |
| PUT    | /api/tasks/:id   | Cập nhật task       |
| DELETE | /api/tasks/:id   | Xóa task            |

## Cấu trúc thư mục
```
devops-project/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── .env.example
│   └── Dockerfile
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   ├── about.html
│   │   ├── health.html
│   │   ├── style.css
│   │   └── app.js
│   ├── nginx.conf
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## Docker Hub
- Backend : `<dockerhub-username>/devops-backend:latest`
- Frontend: `<dockerhub-username>/devops-frontend:latest`
