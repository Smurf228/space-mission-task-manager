# 🚀 Space Mission Task Manager

A cosmic-themed ToDo application where your tasks become **space missions**, categories are **planets**, and priorities are **threat levels**.

## Tech Stack

- **Frontend:** React 18 (Vite), Framer Motion, Axios
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL + Prisma ORM

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+

### 1. Setup Database
Create a PostgreSQL database named `space_missions`:
```sql
CREATE DATABASE space_missions;
```

### 2. Setup Server
```bash
cd server
npm install
cp .env.example .env   # edit DATABASE_URL
npx prisma migrate dev
npx prisma db seed
npm run dev
```

### 3. Setup Client
```bash
cd client
npm install
npm run dev
```

The app will be available at `http://localhost:5173`

## API Endpoints

### Missions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/missions | List missions (filters: status, priority, planetId, sort) |
| GET | /api/missions/:id | Get single mission |
| POST | /api/missions | Create mission |
| PUT | /api/missions/:id | Update mission |
| DELETE | /api/missions/:id | Delete mission |
| PATCH | /api/missions/:id/status | Toggle mission status |

### Planets (categories)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/planets | List planets |
| POST | /api/planets | Create planet |
| PUT | /api/planets/:id | Update planet |
| DELETE | /api/planets/:id | Delete planet |

### Stats
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/stats | Mission statistics |
