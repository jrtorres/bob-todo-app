# Todo Application - Project Plan

## Overview
A basic todo application with Flask backend (Python) and vanilla JavaScript frontend, using SQLite for data persistence.

---

## 1. Project Directory Structure

```
bob-todo-app/
├── backend/
│   ├── app.py                 # Main Flask application
│   ├── models.py              # Database models
│   ├── config.py              # Configuration settings
│   ├── requirements.txt       # Python dependencies
│   └── instance/
│       └── todos.db          # SQLite database (auto-generated)
├── frontend/
│   ├── index.html            # Main HTML file
│   ├── css/
│   │   └── style.css         # Styling
│   └── js/
│       └── app.js            # Frontend JavaScript logic
└── README.md                 # Project documentation
```

---

## 2. API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| GET | `/todos` | Get all todos | None | `[{id, title, description, completed, created_at}]` |
| GET | `/todos/<id>` | Get single todo | None | `{id, title, description, completed, created_at}` |
| POST | `/todos` | Create new todo | `{title, description?}` | `{id, title, description, completed, created_at}` |
| PUT | `/todos/<id>` | Update todo | `{title?, description?, completed?}` | `{id, title, description, completed, created_at}` |
| DELETE | `/todos/<id>` | Delete todo | None | `{message: "Todo deleted"}` |

### Response Format
- **Success**: HTTP 200/201 with JSON data
- **Error**: HTTP 4xx/5xx with `{error: "message"}`

---

## 3. Database Schema

### Table: `todos`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | INTEGER | PRIMARY KEY, AUTOINCREMENT | Unique identifier |
| `title` | TEXT | NOT NULL | Todo title (required) |
| `description` | TEXT | NULL | Optional description |
| `completed` | BOOLEAN | DEFAULT FALSE | Completion status |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Creation timestamp |

### SQLite Schema Definition
```sql
CREATE TABLE todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 4. Technology Stack

### Backend
- **Framework**: Flask 3.0+
- **Database**: SQLite 3
- **ORM**: Flask-SQLAlchemy
- **CORS**: Flask-CORS (for frontend-backend communication)
- **Python Version**: 3.8+

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox/Grid
- **JavaScript**: Vanilla ES6+ (no frameworks)
- **HTTP Client**: Fetch API

### Development Tools
- **Package Manager**: pip (Python)
- **Version Control**: Git
- **Code Editor**: VSCode (or any preferred editor)

---

## 5. Key Features

### Backend Features
- RESTful API design
- JSON request/response format
- Input validation
- Error handling with appropriate HTTP status codes
- CORS enabled for local development
- SQLite database with SQLAlchemy ORM

### Frontend Features
- Single-page application (SPA) behavior
- Real-time UI updates without page refresh
- Add new todos with title and optional description
- Mark todos as complete/incomplete
- Edit existing todos
- Delete todos with confirmation
- Responsive design for mobile and desktop
- Clean, intuitive user interface

---

## 6. Implementation Flow

### Phase 1: Backend Setup
1. Create project structure
2. Set up Python virtual environment
3. Install dependencies (Flask, Flask-SQLAlchemy, Flask-CORS)
4. Configure Flask application
5. Define database models
6. Implement API endpoints
7. Test API with curl or Postman

### Phase 2: Frontend Development
1. Create HTML structure
2. Style with CSS (responsive design)
3. Implement JavaScript for:
   - Fetching and displaying todos
   - Adding new todos
   - Updating todo status
   - Editing todos
   - Deleting todos
4. Add form validation

### Phase 3: Integration & Testing
1. Connect frontend to backend API
2. Test all CRUD operations
3. Handle edge cases and errors
4. Optimize user experience

---

## 7. Architecture Diagram

```mermaid
graph TB
    subgraph Frontend
        A[HTML/CSS/JS<br/>index.html]
    end
    
    subgraph Backend
        B[Flask App<br/>app.py]
        C[SQLAlchemy Models<br/>models.py]
        D[SQLite Database<br/>todos.db]
    end
    
    A -->|HTTP Requests<br/>GET, POST, PUT, DELETE| B
    B -->|JSON Responses| A
    B -->|ORM Operations| C
    C -->|SQL Queries| D
    D -->|Data| C
```

---

## 8. API Request/Response Examples

### Create Todo
```javascript
// Request
POST /api/todos
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}

// Response (201 Created)
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "created_at": "2026-02-26T19:43:36Z"
}
```

### Get All Todos
```javascript
// Request
GET /api/todos

// Response (200 OK)
[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "created_at": "2026-02-26T19:43:36Z"
  },
  {
    "id": 2,
    "title": "Finish project",
    "description": null,
    "completed": true,
    "created_at": "2026-02-25T10:30:00Z"
  }
]
```

### Update Todo
```javascript
// Request
PUT /api/todos/1
Content-Type: application/json

{
  "completed": true
}

// Response (200 OK)
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": true,
  "created_at": "2026-02-26T19:43:36Z"
}
```

### Delete Todo
```javascript
// Request
DELETE /api/todos/1

// Response (200 OK)
{
  "message": "Todo deleted successfully"
}
```

---

## 9. Dependencies

### Backend (requirements.txt)
```
Flask==3.0.0
Flask-SQLAlchemy==3.1.1
Flask-CORS==4.0.0
```

### Frontend
No external dependencies - uses vanilla JavaScript and native browser APIs.

---

## 10. Running the Application

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

The backend will run on `http://localhost:5000`

### Frontend
Simply open [`frontend/index.html`](frontend/index.html) in a web browser, or use a local server:

```bash
cd frontend
python -m http.server 8000
```

Then navigate to `http://localhost:8000`

---

## 11. File Contents Overview

### Backend Files

#### [`backend/app.py`](backend/app.py)
- Flask application initialization
- CORS configuration
- API route definitions
- Request handling and validation
- Error handling

#### [`backend/models.py`](backend/models.py)
- SQLAlchemy Todo model
- Database schema definition
- Model methods (to_dict for JSON serialization)

#### [`backend/config.py`](backend/config.py)
- Database URI configuration
- Flask app settings
- Environment-specific configurations

### Frontend Files

#### [`frontend/index.html`](frontend/index.html)
- Semantic HTML structure
- Form for adding todos
- Container for displaying todos
- Links to CSS and JavaScript

#### [`frontend/css/style.css`](frontend/css/style.css)
- Responsive layout
- Modern, clean design
- Button and form styling
- Todo item styling

#### [`frontend/js/app.js`](frontend/js/app.js)
- API communication functions
- DOM manipulation
- Event handlers
- CRUD operations implementation

---

## 12. Security Considerations

For this basic application:
- Input validation on both frontend and backend
- SQL injection prevention (SQLAlchemy ORM handles this)
- CORS configured for development (restrict in production)
- No authentication (single-user app)

For production deployment, consider adding:
- User authentication and authorization
- HTTPS/SSL
- Rate limiting
- Input sanitization
- Environment variables for sensitive data

---

## 13. Future Enhancements

Potential features to add later:
- User authentication and multi-user support
- Todo categories/tags
- Due dates and reminders
- Priority levels
- Search and filter functionality
- Drag-and-drop reordering
- Dark mode toggle
- Export/import todos
- Real-time sync with WebSockets

---

## 14. Testing Strategy

### Backend Testing
- Test each API endpoint with various inputs
- Verify error handling
- Check database operations
- Use tools like Postman or curl

### Frontend Testing
- Test all user interactions
- Verify API integration
- Check responsive design on different devices
- Test edge cases (empty inputs, long text, etc.)

### Integration Testing
- End-to-end CRUD operations
- Error handling and user feedback
- Performance with multiple todos

---

## Summary

This plan provides a complete blueprint for building a basic todo application with:
- **Clean separation** between frontend and backend
- **RESTful API** design following best practices
- **Simple database** schema optimized for the use case
- **Modern frontend** using vanilla JavaScript
- **Scalable structure** that can be extended with additional features

The application is designed to be easy to set up, understand, and modify, making it perfect for learning full-stack development or as a foundation for more complex projects.