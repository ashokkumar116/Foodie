# 🍔 Foodie — MERN Stack Food Delivery App

A full-stack food delivery web application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

### User
- Browse food items with search (debounced), category filter, sort, and pagination
- Add to cart, adjust quantities, place orders
- View order history with status tracking
- JWT authentication (signup/login)

### Admin
- Add, edit, delete food items with image upload
- View and manage all orders with status updates
- Analytics dashboard with Chart.js (orders over time, top-selling items, revenue insights)

## Tech Stack
- **Frontend:** React (Vite), Redux Toolkit, React Router, Chart.js, Axios
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT, Multer
- **Styling:** Vanilla CSS (dark theme with glassmorphism design)

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally or MongoDB Atlas)

### Backend
```bash
cd backend
npm install
# Edit .env with your MongoDB URI
npm run seed    # Seed database with sample data
npm run dev     # Start server on port 5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev     # Start on port 5173
```

### Login Credentials (Seeded)
| Role  | Email             | Password  |
|-------|-------------------|-----------|
| Admin | admin@foodie.com  | admin123  |
| User  | user@foodie.com   | user123   |

## Project Structure
```
Food-App/
├── backend/          # Express API
│   ├── config/       # DB connection
│   ├── controllers/  # Route handlers
│   ├── middleware/    # Auth, admin, error handling, upload
│   ├── models/       # Mongoose schemas
│   ├── routes/       # API routes
│   └── server.js     # Entry point
├── frontend/         # React app (Vite)
│   └── src/
│       ├── api/      # Axios instance
│       ├── components/ # UI & layout components
│       ├── hooks/    # Custom hooks
│       ├── pages/    # Page components
│       └── store/    # Redux slices
└── README.md
```
