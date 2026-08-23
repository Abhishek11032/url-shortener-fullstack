# URL Shortener

A full-stack URL Shortener application built with React, Node.js, Express, Prisma, PostgreSQL, and JWT Authentication. Users can create short links, track analytics, manage expiration times, and monitor link performance through a responsive dashboard.

## Live Demo

Frontend:
https://url-shortener-fullstack-mu.vercel.app

Backend:
https://url-shortener-fullstack-b2cg.onrender.com

## Features

- User Authentication (JWT)
- URL Shortening
- Custom Expiry Time
- Click Analytics
- Link Deletion
- Update Expiry Time
- Rate Limiting
- Responsive Dashboard
- Remaining Time Tracking
- Link Status Monitoring (Active / Expired)

## Tech Stack

### Frontend
- React
- Vite
- Axios
- React Router
- Tailwind CSS

### Backend
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL (Neon)
- JWT Authentication
- Express Rate Limit

## Project Structure

```bash
Url_shortner/
├── backend/
│   ├── prisma/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## Environment Variables

### Backend (.env)

```env
PORT=8000
DATABASE_URL=your_database_url
JWT_SECRET=your_secret_key
```

### Frontend (.env)

```env
VITE_API_BASE_URL=https://your-backend-url.onrender.com
```

## Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Deployment

### Frontend
- Vercel

### Backend
- Render

### Database
- Neon PostgreSQL

## Screenshots

Add project screenshots here.

## Author

Abhishek Tiwari