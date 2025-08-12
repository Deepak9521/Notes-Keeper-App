# Notes Keeper App - File Structure & Connections

## Overview
This document provides a comprehensive mapping of all file connections and dependencies in the Notes Keeper MERN application.

## Architecture Overview
```
Notes Keeper App (MERN Stack)
├── Client (React Frontend)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
├── Server (Node.js Backend)
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   └── server.js
└── Shared Dependencies
```

## Client-Side Connections (React Frontend)

### 1. Entry Points
- **client/src/index.js** → **client/src/App.js**
  - Entry point that renders the App component

### 2. Main Application Flow
- **client/src/App.js** → 
  - **react-router-dom** (Routing)
  - **./pages/Login** (Login page component)
  - **./pages/Register** (Register page component)
  - **./pages/Dashboard** (Dashboard page component)
  - **./pages/NoteForm** (Note creation/editing form)
  - **./components/ProtectedRoute** (Route protection)
  - **./components/Navbar** (Navigation component)
  - **./styles/App.css** (Global styles)

### 3. Page Components & Their Dependencies

#### Dashboard Page (client/src/pages/Dashboard.js)
- **Dependencies:**
  - **../services/api** (notesAPI.getAllNotes)
  - **../components/NoteCard** (Note display component)
  - **react-router-dom** (useNavigate, Link)
  - **../styles/Dashboard.css**

#### Login Page (client/src/pages/Login.js)
- **Dependencies:**
  - **../services/api** (authAPI.login)
  - **react-router-dom** (useNavigate, Link)
  - **../styles/Auth.css**

#### Register Page (client/src/pages/Register.js)
- **Dependencies:**
  - **../services/api** (authAPI.register)
  - **react-router-dom** (useNavigate, Link)
  - **../styles/Auth.css**

#### NoteForm Page (client/src/pages/NoteForm.js)
- **Dependencies:**
  - **../services/api** (notesAPI.createNote, notesAPI.updateNote, notesAPI.getNoteById)
  - **react-router-dom** (useNavigate, useParams)
  - **../styles/NoteForm.css**

### 4. Component Hierarchy

#### Navbar Component (client/src/components/Navbar.js)
- **Dependencies:**
  - **react-router-dom** (Link, useNavigate)
  - **../styles/Navbar.css**

#### NoteCard Component (client/src/components/NoteCard.js)
- **Dependencies:**
  - **../services/api** (notesAPI.deleteNote)
  - **react-router-dom** (Link)
  - **../styles/NoteCard.css**

#### ProtectedRoute Component (client/src/components/ProtectedRoute.js)
- **Dependencies:**
  - **react-router-dom** (Navigate)

### 5. Service Layer (client/src/services/api.js)
- **Dependencies:**
  - **axios** (HTTP client)
  - **Environment variables** (REACT_APP_API_URL)
- **Provides:**
  - **authAPI** (register, login)
  - **notesAPI** (CRUD operations for notes)

### 6. Styling Connections
- **Global Styles:**
  - **client/src/styles/index.css** → Applied globally
  - **client/src/styles/App.css** → Applied to App.js
- **Component Styles:**
  - Each component imports its own CSS module
  - CSS follows component naming convention

## Server-Side Connections (Node.js Backend)

### 1. Server Entry Point (server/server.js)
- **Dependencies:**
  - **express** (Web framework)
  - **mongoose** (MongoDB ODM)
  - **cors** (CORS middleware)
  - **dotenv** (Environment variables)
  - **./routes/auth** (Authentication routes)
  - **./routes/notes** (Notes CRUD routes)

### 2. Route Structure

#### Authentication Routes (server/routes/auth.js)
- **Dependencies:**
  - **express** (Router)
  - **jsonwebtoken** (JWT token generation)
  - **express-validator** (Input validation)
  - **../models/User** (User model)
  - **../middleware/auth** (Authentication middleware)

#### Notes Routes (server/routes/notes.js)
- **Dependencies:**
  - **express** (Router)
  - **express-validator** (Input validation)
  - **../models/Note** (Note model)
  - **../middleware/auth** (Authentication middleware)

### 3. Data Models

#### User Model (server/models/User.js)
- **Dependencies:**
  - **mongoose** (Schema definition)
  - **bcryptjs** (Password hashing)
- **Used by:**
  - **server/routes/auth.js** (User registration/login)

#### Note Model (server/models/Note.js)
- **Dependencies:**
  - **mongoose** (Schema definition)
- **Used by:**
  - **server/routes/notes.js** (CRUD operations)

### 4. Middleware Layer

#### Authentication Middleware (server/middleware/auth.js)
- **Dependencies:**
  - **jsonwebtoken** (Token verification)
- **Used by:**
  - **server/routes/notes.js** (All protected routes)
  - **server/routes/auth.js** (/me endpoint)

## Cross-System Connections

### API Endpoints Mapping
| Client Service | Server Route | HTTP Method | Purpose |
|----------------|--------------|-------------|---------|
| authAPI.register | /api/auth/register | POST | User registration |
| authAPI.login | /api/auth/login | POST | User login |
| notesAPI.getAllNotes | /api/notes | GET | Get all user notes |
| notesAPI.getNoteById | /api/notes/:id | GET | Get specific note |
| notesAPI.createNote | /api/notes | POST | Create new note |
| notesAPI.updateNote | /api/notes/:id | PUT | Update existing note |
| notesAPI.deleteNote | /api/notes/:id | DELETE | Delete note |

### Data Flow
1. **Client → API Service → HTTP Request → Server Routes → Models → Database**
2. **Database → Models → Server Routes → HTTP Response → API Service → Client Components**

### Environment Variables
- **Client (.env):**
  - `REACT_APP_API_URL=http://localhost:8000/api`
- **Server (.env):**
  - `MONGO_URI=mongodb://localhost:27017/notes-keeper`
  - `JWT_SECRET=your-secret-key`
  - `PORT=8000`

## File Organization Patterns

### Naming Conventions
- **Components:** PascalCase (e.g., NoteCard.js)
- **Pages:** PascalCase (e.g., Dashboard.js)
- **Services:** camelCase (e.g., api.js)
- **Routes:** kebab-case (e.g., auth.js, notes.js)
- **Styles:** ComponentName.css

### Import/Export Patterns
- **Default exports** for components and pages
- **Named exports** for API service methods
- **Module exports** for routes and models

## Security Flow
1. **Authentication:** JWT tokens stored in localStorage
2. **Protected Routes:** Token validation via ProtectedRoute component
3. **API Security:** Auth middleware validates tokens on server
4. **Input Validation:** express-validator on server-side

## Error Handling Flow
1. **Client:** API interceptors handle 401 errors (redirect to login)
2. **Server:** Try-catch blocks with appropriate HTTP status codes
3. **Validation:** express-validator for input validation
4. **Global:** Express error handling middleware

## Development Workflow
1. **Frontend:** React development server (localhost:3000)
2. **Backend:** Node.js server (localhost:8000)
3. **Database:** MongoDB (localhost:27017)
4. **Concurrent:** Both servers run simultaneously during development
