# FreeThings Blog Application

A modern, full-stack blog platform built with the MERN stack (MongoDB, Express, React, Node.js). Designed for a seamless writing and reading experience with a focus on clean aesthetics and performance.

## 🌟 Features

-   **Authentication**: Secure Signup and Login system using JWT (JSON Web Tokens).
-   **Create & Share**: Rich text post creation with image support.
-   **Dashboard**: View all posts from the community in a beautiful grid layout.
-   **Ownership Control**: Users can only edit or delete their own posts.
-   **Image Upload**: Integrated image uploading using MongoDB GridFS.
-   **Responsive Design**: A glassmorphism-inspired UI that looks great on desktop and mobile.
-   **Export**: Export post data to Excel for analysis.

## 🛠️ Tech Stack

**Frontend**
-   **React**: UI Library
-   **React Router**: Client-side routing
-   **Axios**: API integration
-   **CSS**: Custom modern styling with Variables and Flexbox/Grid

**Backend**
-   **Node.js & Express**: API Server
-   **MongoDB & Mongoose**: Database and ODM
-   **Multer & GridFS**: File storage
-   **JWT**: Authentication strategy

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites
-   Node.js (v14+)
-   MongoDB (Local or Atlas Connection String)

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm start
```
The server will run on `http://localhost:8000`.

*Note: Ensure your `.env` file in the backend folder has the correct `DB_USERNAME`, `DB_PASSWORD`, `DB`, `ACCESS_SECRET_KEY`, and `REFRESH_SECRET_KEY`.*

### 2. Frontend Setup

```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```
The frontend will launch at `http://localhost:5173` (or similar).

## 📂 Project Structure

```
├── backend/
│   ├── controllers/   # Logic for Posts, Users, Images
│   ├── database/      # DB Connection
│   ├── model/         # Database Schemas
│   ├── routes/        # API Endpoints
│   └── server.js      # Entry point
│
└── frontend/
    ├── src/
    │   ├── components/ # Reusable UI components
    │   ├── pages/      # Application Pages (Login, Dashboard, etc.)
    │   ├── services/   # API calls
    │   └── App.jsx     # Main Routing
```

## 🔐 Security & Logic

-   **Protection**: Routes like `/create` and `/delete` are protected by JWT middleware.
-   **Authorization**: The backend strictly verifies that the requestor matches the post owner before allowing updates or deletion.
-   **Validation**: Inputs are validated on both client and server sides.

---
*Built with ❤️ by FreeThings.*
