# Backend API Testing Guide

## Prerequisites

- Node.js and npm installed
- Run from `backend` folder
- `backend/.env` configured
- Backend dependencies installed with `npm install`

## Start backend locally

```powershell
cd backend
npm install
npm run dev
```

If the backend starts successfully, you should see `Backend running on http://localhost:5000`.

## Health check

```powershell
curl http://localhost:5000/api
```

Expected result:
```json
{"status":"ok","message":"Mess Management API is available"}
```

## Login with seeded admin user

```powershell
curl -X POST http://localhost:5000/api/auth/login/email `
  -H "Content-Type: application/json" `
  -d '{"email":"admin@example.com","password":"admin123"}'
```

Save the returned `token` for protected requests.

## Example protected request

```powershell
$token = "YOUR_TOKEN"
curl http://localhost:5000/api/dashboard/super `
  -H "Authorization: Bearer $token"
```

## Common test flows

### 1. Get current profile

```powershell
curl http://localhost:5000/api/auth/me `
  -H "Authorization: Bearer $token"
```

### 2. List mess members

```powershell
curl http://localhost:5000/api/users/members `
  -H "Authorization: Bearer $token"
```

### 3. Create an expense

```powershell
curl -X POST http://localhost:5000/api/expense `
  -H "Authorization: Bearer $token" `
  -H "Content-Type: application/json" `
  -d '{"title":"Grocery","amount":1200,"category":"bazar","shareType":"equal"}'
```

### 4. Create a meal entry

```powershell
curl -X POST http://localhost:5000/api/meal `
  -H "Authorization: Bearer $token" `
  -H "Content-Type: application/json" `
  -d '{"date":"2026-05-06","type":"lunch","count":1,"guestCount":0}'
```

### 5. Download monthly report JSON

```powershell
curl "http://localhost:5000/api/report/monthly?month=4&year=2026" `
  -H "Authorization: Bearer $token"
```

## Web testing

1. Install web dependencies:

```powershell
cd ..\web
npm install
```

2. Add or verify `VITE_API_URL` in `web/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

3. Start web app:

```powershell
npm run dev
```

4. Open the local Vite URL shown in the terminal.

5. Log in using the admin user and verify dashboard data loads.

## Notes

- Use `Authorization: Bearer <token>` for protected endpoints.
- Super admin routes require the seeded admin account or another `super_admin` user.
- If OTP SMS is not configured, test `login/mobile` only for code path generation, not delivery.
