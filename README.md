# Personal Book Manager

A simple MERN-style personal book tracker built with **Next.js App Router** (API routes + UI), MongoDB/Mongoose, and JWT auth in httpOnly cookies.

## Features

- Sign up / log in / log out (bcrypt + JWT cookie)
- Protected dashboard and API routes
- Book CRUD scoped to the logged-in user
- Status tracking: Want to Read / Reading / Completed
- Dashboard stats, filters by status/tag, inline status updates

## Setup

1. **Install dependencies**

```bash
npm install
```

2. **Configure environment**

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
MONGODB_URI=mongodb://127.0.0.1:27017/book-manager
JWT_SECRET=your-long-random-secret
```

Make sure MongoDB is running locally (or point `MONGODB_URI` at Atlas).

3. **(Optional) Seed sample data**

```bash
npm run seed
```

Demo account: `demo@example.com` / `password123`

4. **Start the app**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/
    (auth)/login, signup
    (dashboard)/dashboard
    api/auth/... , api/books/...
  components/   BookCard, BookFormModal, StatusBadge, FilterBar, DashboardStats
  lib/          db, jwt, auth helpers
  models/       User, Book
  middleware.ts page auth redirects
```

## API

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/signup` | Create account + set cookie |
| POST | `/api/auth/login` | Log in + set cookie |
| POST | `/api/auth/logout` | Clear cookie |
| GET | `/api/auth/me` | Current user |
| GET | `/api/books` | List books (`?status=&tag=`) |
| POST | `/api/books` | Create book |
| PUT | `/api/books/[id]` | Update book |
| DELETE | `/api/books/[id]` | Delete book |
