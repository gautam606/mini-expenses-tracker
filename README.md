# Expense Tracker - MERN Stack

A full-stack expense tracking application built with MongoDB, Express, React, and Node.js.

## Features

- User authentication (Register/Login)
- Add, edit, and delete expenses
- Categorize expenses
- Visual charts and reports
- Monthly/yearly expense summaries
- Budget setting and alerts
- Search and filter functionality

## Tech Stack

**Frontend:**
- React.js
- React Router
- Axios
- Chart.js / Recharts
- CSS3 / Styled Components

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   cd client && npm install
   ```

3. Create a `.env` file in the root directory (use `.env.example` as template)

4. Start MongoDB service

5. Run the application:
   ```bash
   npm run dev
   ```

The server runs on http://localhost:5000 and the client on http://localhost:3000

## API Endpoints

### Auth Routes
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Expense Routes
- GET `/api/expenses` - Get all expenses
- POST `/api/expenses` - Create new expense
- PUT `/api/expenses/:id` - Update expense
- DELETE `/api/expenses/:id` - Delete expense

### Category Routes
- GET `/api/categories` - Get all categories
- POST `/api/categories` - Create new category
