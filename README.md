# DevOps Project — Task Manager App

## Thông tin sinh viên
- **Họ tên:** Phạm Thanh Nhất  
- **MSSV:** 2251220121 
- **Lớp:** 22CT3

## Mô tả ứng dụng
Ứng dụng quản lý sinh viên (Student Management) – gồm Backend (Node.js/Express), Frontend (HTML/CSS/JS + Nginx), Database (MySQL), triển khai bằng Docker Compose.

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
| GET    | /api/students    | Lấy danh sách SV  |
| POST   | /api/students    | Thêm sinh viên (body: `{fullName, email, phone, className}`) |
| PUT    | /api/students/:id| Cập nhật sinh viên  |
| DELETE | /api/students/:id| Xóa sinh viên       |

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
