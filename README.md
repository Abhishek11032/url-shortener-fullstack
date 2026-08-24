# URL Shortener

A full-stack URL Shortener application built with React, Node.js, Express.js, Prisma ORM, PostgreSQL, and JWT Authentication. The application allows users to generate short URLs, manage link expiration, track analytics, and monitor URL performance through a secure and responsive dashboard.

---

## Live Demo

### Frontend
https://url-shortener-fullstack-mu.vercel.app

### Backend
https://url-shortener-fullstack-b2cg.onrender.com

---

## Features

### Authentication
- User Signup
- User Login
- JWT-based Authentication
- Protected Routes

### URL Management
- Generate Short URLs
- 4 Character Human-Readable Short Codes
- Custom Expiry Time (1–24 Hours)
- Default Expiry Time (6 Hours)
- Update Expiry Time
- Delete Links

### Analytics
- Click Tracking
- Link Analytics Dashboard
- Remaining Time Tracking
- Active / Expired Status Monitoring

### Security & Performance
- Rate Limiting
- Bloom Filter Optimization
- Collision Handling for Short Codes
- Input Validation

---

## Bloom Filter Optimization

To improve performance and reduce unnecessary database queries, a custom Bloom Filter has been implemented from scratch without using any external library.

### How It Works

1. All existing short codes are loaded into the Bloom Filter when the server starts.
2. During URL redirection:
   - If Bloom Filter returns `false`, the short code definitely does not exist and the database query is skipped.
   - If Bloom Filter returns `true`, the database is queried to verify the existence of the URL.
3. Newly generated short codes are automatically inserted into the Bloom Filter.

### Benefits

- Faster URL Lookup
- Reduced Database Load
- Better Scalability
- Improved Response Time

---

## Collision Handling

Short URLs use a 4-character code generated from a custom character set:

```text
abcdefghjkmnpqrstuvwxyz23456789
```

Excluded Characters:

```text
0 O 1 I l
```

These characters were removed to avoid visual confusion.

### Collision Prevention Strategy

1. Generate a random short code.
2. Check Bloom Filter.
3. Verify against PostgreSQL.
4. Handle Prisma P2002 unique constraint errors.
5. Retry generation automatically.

This ensures every generated short URL remains unique.

---

## Tech Stack

### Frontend

- React
- Vite
- Axios
- React Router DOM
- Tailwind CSS

### Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL (Neon)
- JWT Authentication
- Express Rate Limit

### Deployment

- Frontend → Vercel
- Backend → Render
- Database → Neon PostgreSQL

---

## Project Structure

```bash
Url_shortner/
│
├── backend/
│   ├── prisma/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   │
│   ├── tests/
│   │   ├── bloomFilter.test.js
│   │   ├── collisionHandling.test.js
│   │   ├── expiration.test.js
│   │   └── link.service.test.js
│   │
│   ├── stressTest.js
│   ├── stress-test-results.json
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

---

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

---

## Installation

### Clone Repository

```bash
git clone <your-repository-url>
```

---

### Backend Setup

```bash
cd backend

npm install
```

Generate Prisma Client

```bash
npx prisma generate
```

Run Database Migration

```bash
npx prisma migrate deploy
```

Start Backend

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## API Endpoints

### Authentication

#### Signup

```http
POST /api/auth/signup
```

#### Login

```http
POST /api/auth/login
```

#### Profile

```http
GET /api/auth/profile
```

---

### Links

#### Create Short URL

```http
POST /api/links/create
```

#### Get User Links

```http
GET /api/links/my-links
```

#### Update Expiry

```http
PATCH /api/links/:id/expiry
```

#### Delete Link

```http
DELETE /api/links/:id
```

#### Analytics

```http
GET /api/links/:id/analytics
```

#### Redirect

```http
GET /:shortCode
```

---

## Testing

The project includes Jest unit tests for:

- Bloom Filter Functionality
- Short Code Generation
- Collision Handling
- URL Expiration Logic

Run Tests:

```bash
npm test
```

Sample Output:

```bash
PASS tests/bloomFilter.test.js
PASS tests/link.service.test.js
PASS tests/expiration.test.js
PASS tests/collisionHandling.test.js

Test Suites: 4 passed, 4 total
Tests: 7 passed, 7 total
```

---

## Stress Testing

A custom stress-testing script was implemented to evaluate short-code generation and collision rates.

Run:

```bash
node stressTest.js
```

Results are stored in:

```bash
stress-test-results.json
```

Metrics Captured:

- Generated Codes
- Unique Codes
- Total Collisions
- Collision Rate (%)

---

## Security Features

- JWT Authentication
- Protected APIs
- Input Validation
- URL Validation
- Rate Limiting
- Ownership Verification
- Prisma Unique Constraints

---

## Future Improvements

- Custom Alias Support
- QR Code Generation
- Redis Caching
- Link Search & Filtering
- Advanced Analytics Dashboard
- Geo-location Tracking
- Device-Based Analytics

---

## Screenshots

### Dashboard
_Add Screenshot Here_

### Login Page
_Add Screenshot Here_

### URL Creation
_Add Screenshot Here_

### Analytics
_Add Screenshot Here_

---

## Author

**Abhishek Tiwari**

- Software Developer
- React.js | Node.js | Express.js | PostgreSQL | Prisma
- LinkedIn: https://www.linkedin.com/in/abhishek-tiwari
- GitHub: https://github.com

---

## License

This project is created for educational and assessment purposes.