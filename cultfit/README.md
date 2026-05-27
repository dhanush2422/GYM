# health.fit — Full Stack

A full-stack health.fit fitness platform with React frontend, Express backend, and MongoDB database.

## 🗂 Project Structure

```
healthfit/
├── backend/          ← Node.js + Express + MongoDB
│   ├── models/       ← User, Booking, Plan schemas
│   ├── routes/       ← auth, user, plans, bookings
│   ├── middleware/   ← JWT auth guard
│   └── server.js
└── frontend/         ← React + Vite + Tailwind CSS
    └── src/
        ├── components/  ← Navbar, Hero, AuthModal, etc.
        ├── pages/       ← Home, Profile
        ├── context/     ← AuthContext (global state)
        ├── hooks/       ← useInView
        └── utils/       ← axios instance
```

## ⚡ Quick Start

### 1. MongoDB — Install & Run
```bash
# macOS
brew install mongodb-community && brew services start mongodb-community

# Ubuntu
sudo apt install -y mongodb && sudo systemctl start mongodb

# Or use MongoDB Atlas (free cloud): https://cloud.mongodb.com
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MONGODB_URI and JWT_SECRET
npm run dev
# ✅ Runs on http://localhost:5000
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
# ✅ Runs on http://localhost:5173
```

## 🔑 Environment Variables (backend/.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/healthfit
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

## 🔌 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | ❌ | Create account |
| POST | /api/auth/login | ❌ | Login, get JWT |
| GET | /api/auth/me | ✅ | Get current user |
| GET | /api/user/profile | ✅ | Get profile |
| PUT | /api/user/profile | ✅ | Update profile |
| POST | /api/user/subscribe | ✅ | Subscribe to plan |
| GET | /api/plans | ❌ | List all plans |
| GET | /api/bookings | ✅ | My bookings |
| POST | /api/bookings | ✅ | Book a session |
| PUT | /api/bookings/:id/cancel | ✅ | Cancel booking |

## 🛠 Tech Stack

**Frontend:** React 18, Vite, Tailwind CSS, Framer Motion, Axios, React Router v6

**Backend:** Node.js, Express 4, MongoDB, Mongoose, JWT, bcryptjs

## 🚀 Deploy

**Frontend → Vercel:**
```bash
cd frontend && npm run build
# Deploy dist/ to Vercel
```

**Backend → Railway / Render:**
- Set environment variables in dashboard
- Use MongoDB Atlas for cloud database
