# YouTube Backend Clone 🚀

A backend application inspired by YouTube, built using **Node.js, Express.js, MongoDB and Cloudinary**. The project focuses on REST API development, authentication, user management, media uploads, database relationships and scalable backend architecture.

## 📌 Project Overview

This project implements the backend foundation of a video-sharing platform. It provides user authentication, account management, profile image uploads, JWT-based authorization and MongoDB data models for videos, comments, likes, playlists, subscriptions and tweets.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | Database modeling and queries |
| JWT | Authentication and authorization |
| bcrypt | Password hashing |
| Cloudinary | Cloud media storage |
| Multer | File upload handling |
| dotenv | Environment configuration |
| cookie-parser | Cookie handling |
| CORS | Cross-origin resource sharing |

## ✨ Features

### Authentication & Authorization
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Access token and refresh token generation.
- Secure HTTP-only authentication cookies.
- Protected routes using JWT middleware.
- Logout and token refresh functionality.
- Change current password.

### User Management
- Fetch authenticated user details.
- Update account information.
- Upload and update profile avatars.
- Upload profile cover images.
- Fetch user channel profiles.
- Retrieve user watch history.

### Media Management
- Multer-based file handling.
- Cloudinary integration for image uploads.
- Temporary local file storage.
- Automatic temporary file cleanup after upload.

### Database Models

The project includes Mongoose models for:

- User
- Video
- Comment
- Like
- Playlist
- Subscription
- Tweet

## 🏗️ Project Architecture

The application follows a modular backend architecture, separating routes, controllers, middleware, models, database configuration and utility functions.

### Request Flow

1. API clients send HTTP requests to the Express application.
2. Express routes dispatch requests to the appropriate controllers.
3. Authentication middleware verifies protected requests.
4. Controllers execute business logic and interact with MongoDB.
5. Multer handles incoming files and Cloudinary stores uploaded media.
6. Standardized API responses are returned to the client.

### Architecture Diagram

```mermaid
flowchart TD
    A[API Client] --> B[Express Application]
    B --> C[User Routes]
    C --> D{JWT Authentication}
    D --> E[User Controllers]
    E --> F[MongoDB / Mongoose]
    E --> G[Multer File Upload]
    G --> H[Cloudinary]
    E --> I[API Response]
    E --> J[API Error Handling]
```

## 📂 Project Structure

```text
FB-Project/
│
├── public/
│   └── temp/
│
├── src/
│   ├── controllers/
│   │   └── user.controller.js
│   │
│   ├── db/
│   │   └── index.js
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   └── multer.middleware.js
│   │
│   ├── models/
│   │   ├── user.model.js
│   │   ├── video.model.js
│   │   ├── comment.model.js
│   │   ├── like.model.js
│   │   ├── playlist.model.js
│   │   ├── subscription.model.js
│   │   └── tweet.model.js
│   │
│   ├── routes/
│   │   └── user.routes.js
│   │
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── ApiResponse.js
│   │   ├── asyncHandler.js
│   │   └── cloudinary.js
│   │
│   ├── app.js
│   ├── constants.js
│   └── index.js
│
├── .env
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

### 2. Navigate to the Project

```bash
cd FB-Project
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=8000

MONGODB_URI=your_mongodb_connection_string

CORS_ORIGIN=your_frontend_origin

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Replace the placeholder values with your actual credentials.

**Important:** Never commit your `.env` file or expose your API secrets publicly.

### 5. Start the Development Server

```bash
npm run dev
```

The server starts on port `8000` by default, or on the port specified in your environment variables.

## 🔗 API Endpoints

Base URL:

```text
http://localhost:8000/api/v1/users
```

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new user |
| POST | `/login` | Authenticate a user |
| POST | `/logout` | Logout the authenticated user |
| POST | `/refresh-token` | Generate new authentication tokens |
| POST | `/change-password` | Change current password |

### User Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/current-user` | Get authenticated user |
| PATCH | `/update-account` | Update account details |
| PATCH | `/avatar` | Update profile avatar |
| GET | `/history` | Fetch watch history |

### Authentication

Protected endpoints require a valid access token, supplied through the authentication cookie or the Authorization header.

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

## ☁️ Cloudinary Integration

Cloudinary is used for cloud-based image storage.

The upload workflow:

1. Multer receives the uploaded file.
2. The file is temporarily stored locally.
3. Cloudinary uploads the file.
4. The uploaded media URL is stored in MongoDB.
5. The temporary local file is removed.

## 🛡️ Error Handling

The project uses centralized utility classes:

- `ApiError.js` – Standardized API error handling.
- `ApiResponse.js` – Consistent API response structure.
- `asyncHandler.js` – Handles asynchronous controller errors.

## 👨‍💻 Author

**Jaspreet Kaur**


---

⭐ If you find this project interesting, consider giving the repository a star!
