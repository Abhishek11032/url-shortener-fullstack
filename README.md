# URL Shortener

A full-stack URL Shortener built with React, Node.js, Express, Prisma, PostgreSQL, Redis, and Bloom Filter.

## Features

- User Authentication (JWT)
- URL Shortening
- Custom Expiry Time (1–24 Hours)
- Click Analytics
- Link Deletion
- Update Expiry
- Rate Limiting
- Bloom Filter Optimization
- Responsive Dashboard
- Remaining Time Tracking
- Expired Link Status

## Tech Stack

### Frontend

- React
- Tailwind CSS
- Axios
- React Router DOM
- React Hot Toast

### Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- Redis
- JWT Authentication

## Setup

### Backend

```bash
cd backend
npm install
npm run dev
```

### Backend Environment Variables

Create a `.env` file inside the backend folder:

```env
DATABASE_URL=
JWT_SECRET=
REDIS_URL=
PORT=8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Frontend Environment Variables

Create a `.env` file inside the frontend folder:

```env
VITE_API_BASE_URL=http://localhost:8000
```

## Project Structure

```text
Url_shortner
├── backend
├── frontend
└── README.md
```

## Author

Abhishek Tiwari