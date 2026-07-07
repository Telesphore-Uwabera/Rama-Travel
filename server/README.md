# Rama Travels – Node.js + PostgreSQL Backend

## Stack
- **Runtime**: Node.js v18+
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Auth**: JWT (access + refresh tokens) + bcrypt
- **Email**: Nodemailer (Gmail SMTP)
- **Security**: Helmet, CORS, express-rate-limit, express-validator

---

## Setup (5 steps)

### 1. Install PostgreSQL
Download from https://www.postgresql.org/download/ and create a database:
```sql
CREATE DATABASE rama_travels;
```

### 2. Configure environment
```bash
cp .env.example .env
```
Edit `.env` with your database credentials, JWT secrets, and email settings.

**Generate JWT secrets:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```
Run it twice — once for `JWT_SECRET`, once for `JWT_REFRESH_SECRET`.

### 3. Run database migration
```bash
npm run db:migrate
```
This creates all tables (users, visa_applications, tour_bookings, flight_bookings, payments, contact_messages, notifications).

### 4. Seed admin user
```bash
npm run db:seed
```
Creates: `admin@ramatravels.com` / `Admin@RamaTravels2025`  
⚠️ Change this password immediately after first login!

### 5. Start the server
```bash
npm run dev      # development (auto-reload)
npm start        # production
```
Server runs on http://localhost:5000

---

## API Endpoints

### Auth  `/api/auth`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/register` | – | Create account |
| GET | `/verify-email?token=` | – | Verify email |
| POST | `/login` | – | Login → returns JWT + sets cookie |
| POST | `/refresh` | cookie | Get new access token |
| POST | `/logout` | – | Clear refresh token |
| POST | `/forgot-password` | – | Send reset email |
| POST | `/reset-password` | – | Set new password |
| GET | `/me` | JWT | Get own profile |

### Visa Applications  `/api/visa`
| Method | Endpoint | Role | Description |
|--------|----------|------|-------------|
| POST | `/` | client | Submit application |
| GET | `/my` | client | My applications |
| GET | `/my/:id` | client | Single application |
| GET | `/` | admin/staff | All applications |
| PATCH | `/:id/status` | admin/staff | Update status |

### Bookings  `/api/bookings`
| Method | Endpoint | Role | Description |
|--------|----------|------|-------------|
| POST | `/tours` | client | Book a tour |
| GET | `/tours/my` | client | My tour bookings |
| GET | `/tours` | admin/staff | All tour bookings |
| PATCH | `/tours/:id/status` | admin/staff | Update status |
| POST | `/flights` | client | Book a flight |
| GET | `/flights/my` | client | My flight bookings |
| GET | `/flights` | admin/staff | All flight bookings |
| PATCH | `/flights/:id/status` | admin/staff | Update status |

### Contact  `/api/contact`
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/` | – | Submit contact form |
| GET | `/` | admin/staff | All messages |
| PATCH | `/:id/read` | admin/staff | Mark as read |

### Admin  `/api/admin`
| Method | Endpoint | Role | Description |
|--------|----------|------|-------------|
| GET | `/dashboard` | admin | Stats overview |
| GET | `/users` | admin | All users |
| PATCH | `/users/:id` | admin | Update user role/status |
| POST | `/notifications` | admin | Send notification |

---

## Deployment (Railway – recommended free tier)

1. Push code to GitHub
2. Create project on [railway.app](https://railway.app)
3. Add a PostgreSQL plugin — Railway sets `DATABASE_URL` automatically
4. Set all other env vars in the Railway dashboard
5. Set `NODE_ENV=production` and `PORT=5000`
6. Run `npm run db:migrate` via Railway shell after first deploy

---

## Authentication flow

```
Register → email sent → verify link → Login
  ↓
POST /api/auth/login
  ← { accessToken }  (store in sessionStorage)
  ← Set-Cookie: rt=...  (HttpOnly, secure)

Every API request:
  Authorization: Bearer <accessToken>

When access token expires:
  POST /api/auth/refresh  (uses cookie automatically)
  ← { accessToken }  (new token)
```
