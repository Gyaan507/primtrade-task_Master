# Primetrade - Backend Developer Intern Assignment

A robust, scalable REST API built with Node.js and MongoDB, featuring Role-Based Access Control (RBAC) and JWT authentication, accompanied by a modern React frontend UI. This project was built for the Primetrade Backend Developer (Intern) Assignment.

## 🚀 Project Overview

This full-stack application fulfills the assignment requirements to design secure, scalable backend systems. It features a primary backend API and a supportive basic frontend UI to demonstrate and interact with the APIs.

### Core Features Implemented:

- **Authentication:** User registration and login APIs with secure password hashing (bcrypt) and JWT token handling.
- **Authorization:** Role-based access control distinguishing between `user` and `admin` privileges.
- **CRUD Operations:** Full Create, Read, Update, and Delete capabilities for a secondary entity (Tasks).
- **Interactive Dashboard:** A React-based protected dashboard (JWT required) that displays API success/error messages.
- **API Documentation:** Exported Postman collection included for easy testing.

---

## 💻 Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose) for schema design & management
- **Frontend:** React.js (Vite) with React Router
- **Security:** JWT, bcryptjs

---

## 🛠️ Local Setup & Installation

### Prerequisites

- Node.js installed on your machine
- MongoDB locally installed or a MongoDB Atlas URI

### 1. Backend Setup

1. Open a terminal and navigate to the backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the backend directory with the following variables:

```
PORT=5001
MONGO_URI=mongodb://localhost:27017/intern_assignment
JWT_SECRET=your_super_secret_jwt_key
```

4. Start the development server:

```bash
npm run dev
```

The backend will run on `http://localhost:5001`

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the Vite development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

---

## 📄 API Documentation

The complete API documentation is provided as a Postman collection.

To test the endpoints:

1. Open Postman.
2. Click **Import** and select the `Primetrade_API_Collection.json` file included in this repository.
3. Ensure the backend server is running on port 5001.

---

## 📈 Scalability & Deployment Note

To ensure this project structure is scalable for new modules and high-traffic production environments, the following architecture upgrades should be implemented:

- **Caching (Redis):** Introduce Redis caching for frequently accessed, read-heavy data (like global task lists or user profiles) to significantly reduce database load and improve response times.

- **Microservices Architecture:** As the application grows, decouple the Authentication service from the core Entity (Task) service to allow independent scaling, deployment, and fault tolerance.

- **Containerization:** Use Docker to containerize both the frontend and backend applications, ensuring consistent environments across development and production, and enabling easy orchestration with Kubernetes.

- **Load Balancing:** Deploy multiple instances of the Node.js API behind a load balancer (such as NGINX or AWS ALB) to evenly distribute incoming network traffic and prevent single points of failure.

- **Database Optimization:** Ensure proper indexing on queried fields in MongoDB and establish read replicas to separate read/write operations during heavy load.
