# WorkForce EMS

A MERN-stack Employee Management System adapted from the uploaded Hospital Management System's layered Spring Boot architecture.

## Stack
- MongoDB + Mongoose
- Express.js + Node.js (ES modules)
- React + Vite
- JWT in HttpOnly cookies, bcryptjs, Zod validation
- Vitest + Supertest (backend test foundation)

## Features
- Admin and HR login
- Admin-only user creation
- Employee CRUD, search, department/status filters, pagination
- Department CRUD
- Dashboard statistics
- Centralized API errors and request validation
- Responsive React dashboard

## Architecture
`Routes -> Middleware -> Controllers -> Services -> Repositories -> Mongoose Models -> MongoDB`

This preserves the separation of concerns used by the source Java project (Controller, Service, Repository), while translating it to Express/Mongoose.

## Prerequisites
Node.js 20+ and MongoDB local or Atlas.

## Setup
1. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`, `JWT_SECRET`, and bootstrap admin credentials.
2. Copy `frontend/.env.example` to `frontend/.env`.
3. Install dependencies in each folder:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
4. Create the initial administrator:
   ```bash
   cd backend && npm run seed:admin
   ```
5. Run the API:
   ```bash
   cd backend && npm run dev
   ```
6. In another terminal run the frontend:
   ```bash
   cd frontend && npm run dev
   ```

Frontend: http://localhost:5173  
API: http://localhost:5000/api/v1  
Health: http://localhost:5000/api/v1/health

## Default admin
Set `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `backend/.env` before running the seed command. No default password is committed.

## Environment and security
- Never commit `.env` files.
- Use a long random `JWT_SECRET` (32+ characters).
- In production set `NODE_ENV=production`, configure HTTPS, and set `COOKIE_SAME_SITE` appropriately for your deployment.
- Configure `CLIENT_URL` to the exact frontend origin.
- The API uses HttpOnly cookies. Axios sends credentials with `withCredentials: true`.
- This is an assessment starter. Before production deployment add CSRF protection appropriate to the chosen cookie deployment, audit logging, stronger operational monitoring, and backup policies.

## API overview
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`
- `GET /api/v1/dashboard/stats`
- `GET|POST /api/v1/employees`
- `GET|PUT|DELETE /api/v1/employees/:id`
- `GET|POST /api/v1/departments`
- `PUT|DELETE /api/v1/departments/:id`
- `GET|POST /api/v1/users` (ADMIN only)

## Testing
```bash
cd backend
npm test
```
Manual end-to-end test checklist:
1. Log in as seeded admin.
2. Create a department.
3. Create an employee assigned to that department.
4. Search/filter and paginate employees.
5. Update employee and verify dashboard totals.
6. Create an HR user and verify HR cannot access user administration.
7. Log out and verify protected APIs return 401.

## Code0 development record
Complete `CODE0_USAGE.md` during actual development. Do not claim Code0 activities that were not performed. Record the prompt, suggestion, independent verification, and outcome for 3–5 genuine activities.
