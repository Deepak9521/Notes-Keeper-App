# Notes Keeper - MERN Stack Application 📝

A full-stack notes management application built with the MERN stack (MongoDB, Express, React, Node.js) featuring secure user authentication and comprehensive note-taking capabilities.

## 🚀 Live Demo
<!-- Add your deployed link here when ready -->
<!-- [Live Demo](https://your-deployed-app.com) -->

## ✨ Features

- **🔐 Secure User Authentication**: Registration and login with JWT tokens
- **📝 Notes Management**: Create, read, update, and delete notes with rich text support
- **🏷️ Tag System**: Organize notes with customizable tags
- **🔍 Search & Filter**: Find notes by content, title, or tags
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **🎨 Modern UI**: Clean, intuitive interface with dark mode support
- **⚡ Fast Performance**: Optimized for speed and user experience
- **🔒 Security**: Password hashing, JWT authentication, and input validation

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API calls
- **CSS Modules** - Component-scoped styling
- **React Scripts** - Build tooling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Token authentication
- **Bcryptjs** - Password hashing
- **Nodemailer** - Email service for password reset

## 📁 Project Structure

```
notes-keeper-mern/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Route-based components
│   │   ├── services/      # API service layer
│   │   └── styles/        # CSS stylesheets
├── server/                # Express backend
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── middleware/        # Authentication middleware
│   └── server.js          # Server entry point
├── app/                   # Next.js app (additional)
└── components/            # Shared UI components
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/notes-keeper-mern.git
cd notes-keeper-mern
```

2. **Backend Setup**
```bash
cd server
npm install
```

3. **Frontend Setup**
```bash
cd ../client
npm install
```

4. **Environment Variables**
Create a `.env` file in the `server` directory:
```env
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=8000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
```

5. **Start the Application**

**Backend:**
```bash
cd server
npm run dev    # Development with nodemon
# or
npm start      # Production
```

**Frontend:**
```bash
cd client
npm start      # Runs on http://localhost:3001
```

## 🔗 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password` | Reset password with token |
| GET | `/api/auth/me` | Get current user profile |

### Notes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | Get all notes for authenticated user |
| GET | `/api/notes/:id` | Get specific note |
| POST | `/api/notes` | Create new note |
| PUT | `/api/notes/:id` | Update existing note |
| DELETE | `/api/notes/:id` | Delete note |
| GET | `/api/notes/search` | Search notes by content |
| GET | `/api/notes/filter` | Filter notes by tags |

## 🎯 Usage Guide

### Getting Started
1. Register a new account or login with existing credentials
2. Create your first note by clicking "New Note"
3. Add title, content, and tags to organize your notes
4. Use the search bar to find specific notes quickly
5. Edit or delete notes as needed

### Features Walkthrough
- **Dashboard**: View all your notes in a grid/list layout
- **Note Creation**: Rich text editor with formatting options
- **Tag Management**: Add multiple tags to categorize notes
- **Search**: Instant search across titles and content
- **Responsive**: Works perfectly on all device sizes

## 🧪 Testing

### Backend Testing
```bash
cd server
npm test
```

### Frontend Testing
```bash
cd client
npm test
```

## 🐛 Troubleshooting

### Common Issues

**1. MongoDB Connection Error**
```bash
# Ensure MongoDB Atlas connection string is correct
# Check if IP is whitelisted in MongoDB Atlas
# Verify network connectivity
```

**2. Port Already in Use**
```bash
# Change port in .env file or kill existing process
lsof -ti:8000 | xargs kill -9  # Linux/Mac
# or
netstat -anoI have gathered the following information:

- The backend server is set up with Express, connects to MongoDB using Mongoose, and has routes for authentication and notes.
- The server has error handling middleware and a health check endpoint.
- The client is a React app running on port 3001 with axios for API calls and a proxy to the backend on port 8000.
- The server and client package.json files have the necessary dependencies for their respective roles.

Next, I will check the server routes files (auth.js and notes.js) to see if there are any obvious errors or improvements needed.

Starting with server/routes/auth.js:

<read_file>
<path>server/routes/auth.js</path>
</read_file>
