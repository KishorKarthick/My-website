# Petal Pearls - Full Stack Application

A full-stack application with React frontend and Express backend connected to MongoDB.

## Project Structure
```
project/
├── frontend/          # React application
├── backend/           # Express server
└── package.json       # Root package manager
```

## Setup Instructions

1. Install all dependencies:
```bash
npm run install-all
```

2. Development mode (runs both frontend and backend):
```bash
npm run dev
```

3. Run individually:
```bash
# Backend only (port 3001)
npm run backend

# Frontend only (port 3000)
npm run frontend
```

4. Production:
```bash
npm run build
npm start
```

## Available Scripts
- `npm run dev` - Run both frontend and backend in development
- `npm run backend` - Run only backend server
- `npm run frontend` - Run only frontend
- `npm run install-all` - Install dependencies for both projects
- `npm run build` - Build frontend for production
- `npm start` - Run production backend server

## Ports
- Frontend: http://localhost:3000
- Backend: http://localhost:3001