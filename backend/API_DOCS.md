# Backend API Documentation

## Overview

This backend exposes a REST API under `/api/*`.
It uses JWT-based auth for protected routes and supports both email/password login and mobile OTP login.

The backend supports SQLite by default and can be configured for PostgreSQL using environment variables in `backend/.env`.

## Quick Reference

| Method | Route | Purpose | Auth |
| --- | --- | --- | --- |
| POST | /api/auth/login/email | Login with email/password | No |
| POST | /api/auth/login/mobile | Send login OTP | No |
| POST | /api/auth/login/mobile/verify | Verify OTP and login | No |
| POST | /api/auth/reset-password | Request password reset | No |
| GET | /api/auth/me | Get current user profile | Yes |
| POST | /api/auth/profile/pic | Upload profile picture | Yes |
| PUT | /api/auth/profile/mess-name | Update mess name | Yes |
| POST | /api/auth/mess/logo | Upload mess logo | Yes (super_admin) |
| DELETE | /api/auth/account | Request account deletion | Yes |
| GET | /api/auth/2fa/setup | Generate 2FA setup | Yes |
| POST | /api/auth/2fa/verify | Enable 2FA | Yes |
| GET | /api/users/members | List mess members | Yes |
| GET | /api/dashboard/super | Super admin dashboard | Yes |
| GET | /api/dashboard/member | Member dashboard | Yes |
| POST | /api/expense | Create expense | Yes |
| PUT | /api/expense/:id/verify | Verify expense | Yes (super_admin) |
| GET | /api/expense | List expenses | Yes |
| POST | /api/expense/recurring | Create recurring expense | Yes (super_admin) |
| POST | /api/meal | Create meal entry | Yes |
| POST | /api/meal/bulk | Create bulk meal entries | Yes |
| PUT | /api/meal/:id | Update meal entry | Yes |
| DELETE | /api/meal/:id | Delete meal entry | Yes |
| GET | /api/meal/history | Meal history | Yes |
| GET | /api/meal/report/monthly | Download meal report PDF | Yes |
| POST | /api/meal/meal-off | Set meal off status | Yes |
| POST | /api/payment | Record payment | Yes |
| POST | /api/payment/bulk | Bulk payments | Yes (super_admin) |
| GET | /api/payment/history | Payment history | Yes |
| GET | /api/payment/receipt/:id | Download receipt PDF | Yes |
| GET | /api/report/monthly | Monthly report / export | Yes |
| GET | /api/export/all | Export all mess data | Yes (super_admin) |
| PUT | /api/settings/mess-name | Update mess display name | Yes |
| POST | /api/settings/logo | Upload mess logo | Yes |
| PUT | /api/settings/language | Update language | Yes |
| PUT | /api/settings/dark-mode | Update dark mode preference | Yes |
| POST | /api/settings/logout-all | Logout from all devices | Yes |
| PUT | /api/settings/guest-config | Update guest config | Yes (super_admin) |
| POST | /api/poll | Create poll | Yes (super_admin) |
| POST | /api/poll/vote/:id | Vote in poll | Yes |
| GET | /api/poll | List active polls | Yes |
| POST | /api/calendar | Create calendar event | Yes (super_admin) |
| GET | /api/calendar | List calendar events | Yes |
| GET | /api/chat | List chat messages | Yes |
| POST | /api/chat | Send chat message | Yes |
| POST | /api/loan | Create loan | Yes (super_admin) |
| POST | /api/loan/pay/:id | Pay loan | Yes |
| GET | /api/loan | Get loans | Yes |
| POST | /api/notification/register-token | Save push token | Yes |
| POST | /api/notification/send-announcement | Send announcement | Yes (super_admin) |
| GET | /api/notification/announcements | Get announcements | Yes |
| POST | /api/barcode/scan | Scan barcode | Yes |
| POST | /api/voice | Parse voice command | Yes |

---

## Authentication

### POST /api/auth/login/email
- Description: Login with email and password
- Body:
  - `email` (string)
  - `password` (string)
- Response:
  - `token` (JWT)
  - `user` object

### POST /api/auth/login/mobile
- Description: Send OTP to mobile number
- Body:
  - `mobile` (string)
- Response:
  - `message`

### POST /api/auth/login/mobile/verify
- Description: Verify OTP and login
- Body:
  - `mobile` (string)
  - `otp` (string)
- Response:
  - `token` (JWT)
  - `user` object

### POST /api/auth/reset-password
- Description: Request password reset link via email or mobile
- Body:
  - `emailOrMobile` (string)
- Response:
  - `message`

### GET /api/auth/me
- Description: Get current user profile
- Auth: Bearer token required
- Response:
  - current user's profile

### POST /api/auth/profile/pic
- Description: Upload profile picture
- Auth: Bearer token required
- File: `pic`
- Response:
  - `pic` path

### PUT /api/auth/profile/mess-name
- Description: Update user's mess name
- Auth: Bearer token required
- Body:
  - `messName` (string)

### POST /api/auth/mess/logo
- Description: Upload mess logo (super_admin only)
- Auth: Bearer token required
- File: `logo`

### DELETE /api/auth/account
- Description: Request account deletion
- Auth: Bearer token required

### GET /api/auth/2fa/setup
- Description: Generate 2FA secret and QR code
- Auth: Bearer token required

### POST /api/auth/2fa/verify
- Description: Verify 2FA token and enable 2FA
- Auth: Bearer token required
- Body:
  - `token` (string)

---

## Users

### GET /api/users/members
- Description: Fetch mess members
- Auth: Bearer token required

---

## Dashboard

### GET /api/dashboard/super
- Description: Super admin dashboard stats
- Auth: Bearer token required

### GET /api/dashboard/member
- Description: Member dashboard stats
- Auth: Bearer token required

---

## Expense

### POST /api/expense
- Description: Create expense
- Auth: Bearer token required
- Body:
  - `title`, `amount`, `category`, `shareType`
  - `shareWith` (JSON array string of user IDs)
  - `installment`, `recurring` (optional JSON)
- Optional file: `receipt`

### PUT /api/expense/:id/verify
- Description: Verify expense (super_admin only)
- Auth: Bearer token required

### GET /api/expense
- Description: List expenses for current mess
- Auth: Bearer token required
- Query:
  - `category`, `month`, `year`

### POST /api/expense/recurring
- Description: Create recurring expense (super_admin only)
- Auth: Bearer token required
- Body:
  - `title`, `amount`, `category`, `interval`

---

## Meal

### POST /api/meal
- Description: Add meal entry
- Auth: Bearer token required
- Body:
  - `date`, `type`, `count`, `guestCount`, `guestOf`, `isOff`

### POST /api/meal/bulk
- Description: Add bulk meal entries
- Auth: Bearer token required
- Body:
  - `entries` (array)

### PUT /api/meal/:id
- Description: Update meal entry
- Auth: Bearer token required

### DELETE /api/meal/:id
- Description: Delete meal entry
- Auth: Bearer token required

### GET /api/meal/history
- Description: Get current user's meal history
- Auth: Bearer token required

### GET /api/meal/report/monthly
- Description: Download monthly meal report PDF
- Auth: Bearer token required
- Query:
  - `month`, `year`

### POST /api/meal/meal-off
- Description: Set meal off status for current user
- Auth: Bearer token required
- Body:
  - `isOff` (boolean)
  - `reason` (string)

---

## Payment

### POST /api/payment
- Description: Record payment
- Auth: Bearer token required
- Body:
  - `amount`, `method`, `transactionId`

### POST /api/payment/bulk
- Description: Create bulk payments (super_admin only)
- Auth: Bearer token required
- Body:
  - `payments` (array)

### GET /api/payment/history
- Description: Get current user's payment history
- Auth: Bearer token required

### GET /api/payment/receipt/:id
- Description: Download payment receipt PDF
- Auth: Bearer token required

---

## Reports & Export

### GET /api/report/monthly
- Description: Monthly report summary and export
- Auth: Bearer token required
- Query:
  - `month`, `year`, `format` (`pdf`, `xlsx`, `csv`)

### GET /api/export/all
- Description: Export mess data
- Auth: Bearer token required
- Query:
  - `format` (`json` or `csv`)

---

## Settings

### PUT /api/settings/mess-name
- Description: Update mess display name
- Auth: Bearer token required

### POST /api/settings/logo
- Description: Upload mess logo
- Auth: Bearer token required
- File: `logo`

### PUT /api/settings/language
- Description: Update preferred language
- Auth: Bearer token required

### PUT /api/settings/dark-mode
- Description: Update dark mode preference
- Auth: Bearer token required

### POST /api/settings/logout-all
- Description: Invalidate all sessions for current user
- Auth: Bearer token required

### PUT /api/settings/guest-config
- Description: Update guest meal config (super_admin only)
- Auth: Bearer token required
- Body:
  - `guestMealRate`, `guestMealLimit`, `allowGuestForAll`

---

## Poll

### POST /api/poll
- Description: Create a poll (super_admin only)
- Auth: Bearer token required

### POST /api/poll/vote/:id
- Description: Vote in an active poll
- Auth: Bearer token required
- Body:
  - `option` (string)

### GET /api/poll
- Description: Get active polls
- Auth: Bearer token required

---

## Calendar

### POST /api/calendar
- Description: Create calendar event (super_admin only)
- Auth: Bearer token required

### GET /api/calendar
- Description: List calendar events
- Auth: Bearer token required
- Query:
  - `start`, `end`

---

## Chat

### GET /api/chat
- Description: Get chat messages for mess
- Auth: Bearer token required

### POST /api/chat
- Description: Send a chat message
- Auth: Bearer token required
- Body:
  - `message` (string)

---

## Loan

### POST /api/loan
- Description: Create a loan record (super_admin only)
- Auth: Bearer token required

### POST /api/loan/pay/:id
- Description: Record loan repayment
- Auth: Bearer token required
- Body:
  - `amount` (number)

### GET /api/loan
- Description: Get current user's loans
- Auth: Bearer token required

---

## Notification

### POST /api/notification/register-token
- Description: Save FCM/device token for push notifications
- Auth: Bearer token required
- Body:
  - `token` (string)

### POST /api/notification/send-announcement
- Description: Send announcement to mess members (super_admin only)
- Auth: Bearer token required
- Body:
  - `title`, `body`

### GET /api/notification/announcements
- Description: Get announcements for current mess
- Auth: Bearer token required

---

## Barcode

### POST /api/barcode/scan
- Description: Scan a barcode and optionally fetch product info
- Auth: Bearer token required
- Body:
  - `barcode` (string)

---

## Voice Command

### POST /api/voice
- Description: Parse a voice command and create meal or expense actions
- Auth: Bearer token required
- Body:
  - `command` (string)

---

## Testing the API

### Recommended local steps
1. Install dependencies:
   ```powershell
   cd backend
   npm install
   ```
2. Start the backend:
   ```powershell
   npm run dev
   ```
3. Call the health endpoint:
   ```powershell
   curl http://localhost:5000/api
   ```
4. Authenticate via email login using the seeded admin account or mobile OTP.

### Example curl login
```powershell
curl -X POST http://localhost:5000/api/auth/login/email `
  -H "Content-Type: application/json" `
  -d '{"email":"admin@example.com","password":"admin123"}'
```

### Example protected request
```powershell
curl http://localhost:5000/api/dashboard/super `
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Testing the Web

### Recommended local steps
1. Install web dependencies:
   ```powershell
   cd web
   npm install
   ```
2. Start the web app:
   ```powershell
   npm run dev
   ```
3. Make sure `web/.env` or `VITE_API_URL` points to the backend, for example:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Open the browser to the Vite local URL shown in the terminal.

### Notes
- The web app uses `AuthContext` and stores the JWT token in `localStorage`.
- The backend health endpoint is at `/api` and should return an availability JSON object.

---

## Notes
- Backend route protection requires `Authorization: Bearer <token>` for most routes.
- Super admin-only routes require role `super_admin`.
- OTP login auto-registers new mobile users if the mobile number is not already present.
- If you want, I can also generate a Postman collection from these endpoints.