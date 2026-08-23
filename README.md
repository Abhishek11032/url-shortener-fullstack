# URL Shortener

A full-stack URL Shortener application built with React, Node.js, Express, Prisma, PostgreSQL, Redis, and Bloom Filter.

## Features

- User Authentication using JWT
- URL Shortening
- Custom Expiry Time (1–24 Hours)
- URL Redirection
- Click Analytics
- Link Deletion
- Update Link Expiry
- Rate Limiting
- Redis Caching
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

## Project Structure

```text
Url_shortner
├── backend
├── frontend
└── README.md
```

## Setup

### Clone Repository

```bash
git clone <repository-url>
cd Url_shortner
```

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

### Backend Environment Variables

Create a `.env` file inside the backend folder:

```env
PORT=8000
JWT_SECRET=your_jwt_secret
DATABASE_URL=your_postgresql_connection_string
REDIS_URL=your_redis_connection_string
```

## Frontend Setup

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

## Available Features

### Authentication
- User Registration
- User Login
- Protected Routes

### URL Management
- Create Short URL
- Custom Expiry Time
- Copy Short URL
- Delete URL
- Update Expiry

### Analytics
- Total Click Count
- Individual URL Analytics
- Dashboard Statistics

### Performance Optimizations
- Redis Caching
- Bloom Filter for Fast Lookup
- API Rate Limiting

## Author

Abhishek Tiwari