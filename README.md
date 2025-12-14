# 🍬 Sweet Shop Management System (TDD Kata)

A full-stack **Sweet Shop Management System** developed using **Test-Driven Development (TDD)** principles.  
This project demonstrates backend API development, authentication, authorization, database integration, automated testing, and frontend integration using modern web technologies.

---

## 🔗 Public Repository

**GitHub Repository:**  
https://github.com/<your-username>/sweet-shop-management

---

## 📌 Project Overview

The Sweet Shop Management System allows users to manage and interact with a sweet shop inventory through a secure and role-based application.

The system supports:
- User registration and login
- Viewing and purchasing sweets
- Searching sweets using filters
- Admin-level inventory management

The backend is built with a strong focus on **TDD**, ensuring correctness and maintainability of core business logic.

---

## 🧰 Tech Stack

### Backend
- Node.js
- TypeScript
- Express.js
- Sequelize ORM
- PostgreSQL (SQLite used for testing)
- JWT Authentication
- Jest (Testing)

### Frontend
- React
- TypeScript
- Vite
- Axios
- React Router

### Development Practices
- Test-Driven Development (Red → Green → Refactor)
- RESTful API design
- Role-based access control
- Clean coding practices
- AI-assisted development (documented below)

---

## ✨ Features Implemented

### Authentication
- User registration
- User login
- JWT-based authentication
- Protected routes

### Sweets & Inventory
- View all sweets
- Search sweets by:
  - Name
  - Category
  - Price range
- Purchase sweets (quantity decreases automatically)
- Inventory validation (purchase disabled when stock is zero)

### Admin Features (Backend)
- Add new sweets
- Update sweet details
- Delete sweets
- Restock sweets
- Admin-only protected API endpoints

---

## ⚠️ Known Limitations / Incomplete Areas

The following limitations are documented transparently:

### Admin Panel (Frontend)
- Backend support for admin operations is **fully implemented and tested**
- Frontend UI for admin actions (add, update, delete sweets) is **partially implemented**
- Admin operations can still be tested using API tools (Postman / Thunder Client)

### Search Results Visibility
- Search functionality is fully implemented in the backend
- If the database does not contain sweets, the search results will appear empty
- Data must be added (via admin API or seeding) to see results in the UI

These limitations do not affect backend correctness or test coverage.

---

## 🗂️ Project Structure

sweet-shop-management/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── services/
│   │   ├── middleware/
│   │   ├── utils/
│   │   └── app.ts
│   ├── tests/
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── auth/
│   │   └── api/
│   ├── package.json
│   └── vite.config.ts
│
├── screenshots/
│
└── README.md





---

## ⚙️ Setup & Run Locally

### Prerequisites
- Node.js (v18+ recommended)
- npm
- PostgreSQL (optional for development)

---

## 🚀 Project Runtime Information

### 🔧 Backend Setup

The backend server runs on the following URL:http://localhost:5000


#### ✅ Health Check Endpoint

Use this endpoint to verify that the backend server is running correctly:http://localhost:5000/health


A successful response confirms the backend is healthy and operational.

---

## 🎨 Frontend Setup

Follow the steps below to run the frontend locally:

cd frontend
npm install
npm run dev

Once started, the frontend application will be available at:

http://localhost:5173


##Test Report

The backend is developed following Test-Driven Development (TDD) principles and includes comprehensive automated testing to ensure reliability and correctness.

▶️ Run Backend Tests

To execute the test suite, run the following commands:

cd backend
npm test

📊 Test Coverage Includes

User model validations

Authentication services

JWT utility functions

Middleware (authentication & admin authorization)

Inventory services

REST API endpoints

✅ Sample Test Output
Test Suites: 8 passed, 8 total
Tests:       28 passed, 28 total
Snapshots:   0 total
