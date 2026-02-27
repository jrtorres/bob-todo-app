# 📝 Todo Application

A full-stack todo application with a Flask backend and vanilla JavaScript frontend. Simple, elegant, and production-ready.

![Todo App](https://img.shields.io/badge/Status-Complete-success)
![Python](https://img.shields.io/badge/Python-3.8+-blue)
![Flask](https://img.shields.io/badge/Flask-3.0-green)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)

## ✨ Features

### Backend
- ✅ RESTful API with Flask
- ✅ SQLite database with SQLAlchemy ORM
- ✅ CORS enabled for frontend communication
- ✅ Input validation and error handling
- ✅ Automatic database initialization

### Frontend
- ✅ Modern, responsive UI design
- ✅ Real-time updates without page refresh
- ✅ Filter todos by status (All, Active, Completed)
- ✅ Edit and delete functionality
- ✅ Toast notifications
- ✅ Mobile-friendly design
- ✅ No framework dependencies (vanilla JS)

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Modern web browser

### 1. Clone or Navigate to Project

```bash
cd /Users/jrtorres/tmp/bob-tests/bob-todo-app
```

### 2. Start the Backend

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
source venv/bin/activate  # macOS/Linux
# or
venv\Scripts\activate  # Windows

# Install dependencies
pip install -r requirements.txt

# Run the Flask server
python app.py
```

The backend will start on `http://localhost:5005`

### 3. Start the Frontend

Open a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Start a local server
python -m http.server 8000
```

Then open your browser and navigate to `http://localhost:8000`

**Alternative**: Simply open `frontend/index.html` directly in your browser.

## 📁 Project Structure

```
bob-todo-app/
├── backend/
│   ├── app.py              # Main Flask application
│   ├── models.py           # SQLAlchemy Todo model
│   ├── database.py         # Database initialization
│   ├── requirements.txt    # Python dependencies
│   ├── todos.db           # SQLite database (auto-generated)
│   └── README.md          # Backend documentation
├── frontend/
│   ├── index.html         # Main HTML structure
│   ├── css/
│   │   └── styles.css     # Responsive styling
│   ├── js/
│   │   └── app.js         # JavaScript logic
│   └── README.md          # Frontend documentation
├── todo-app-plan.md       # Detailed project plan
├── QUICK_REFERENCE.md     # Quick reference guide
└── README.md              # This file
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/<id>` | Get single todo |
| POST | `/api/todos` | Create new todo |
| PUT | `/api/todos/<id>` | Update todo |
| DELETE | `/api/todos/<id>` | Delete todo |
| GET | `/api/health` | Health check |

## 💾 Database Schema

```sql
CREATE TABLE todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🎨 Screenshots

### Desktop View
- Clean, modern interface
- Easy-to-use todo management
- Filter by status

### Mobile View
- Fully responsive design
- Touch-friendly buttons
- Optimized for small screens

## 🧪 Testing

### Test Backend API

```bash
# Health check
curl http://localhost:5000/api/health

# Get all todos
curl http://localhost:5000/api/todos

# Create a todo
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Test Todo", "description": "Testing the API"}'

# Update a todo
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# Delete a todo
curl -X DELETE http://localhost:5000/api/todos/1
```

### Test Frontend

1. Open the application in your browser
2. Add a new todo
3. Mark it as complete
4. Edit the todo
5. Delete the todo
6. Test filters (All, Active, Completed)

## 🛠️ Technology Stack

### Backend
- **Flask 3.0** - Web framework
- **Flask-SQLAlchemy 3.1** - ORM
- **Flask-CORS 4.0** - CORS support
- **SQLite 3** - Database

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling (Flexbox, Grid, Animations)
- **JavaScript ES6+** - Logic (Fetch API, async/await)

## 📝 Usage Examples

### Adding a Todo

1. Enter a title in the input field
2. Optionally add a description
3. Click "Add Todo" or press Enter

### Managing Todos

- **Complete**: Click the checkbox
- **Edit**: Click the "Edit" button
- **Delete**: Click the "Delete" button (with confirmation)

### Filtering

- **All**: View all todos
- **Active**: View incomplete todos
- **Completed**: View completed todos

## 🔧 Configuration

### Change Backend Port

Edit `backend/app.py`:

```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

### Change API URL

Edit `frontend/js/app.js`:

```javascript
const API_BASE_URL = 'http://localhost:5001/api';
```

### Customize Colors

Edit `frontend/css/styles.css`:

```css
:root {
    --primary-color: #4f46e5;
    --success-color: #10b981;
    /* ... more variables */
}
```

## 🐛 Troubleshooting

### Backend Issues

**Problem**: `ModuleNotFoundError: No module named 'flask'`

**Solution**: Make sure you've activated the virtual environment and installed dependencies:
```bash
source venv/bin/activate
pip install -r requirements.txt
```

**Problem**: Port 5000 already in use

**Solution**: Change the port in `app.py` or kill the process using port 5000.

### Frontend Issues

**Problem**: "Failed to load todos"

**Solution**: 
1. Ensure backend is running on `http://localhost:5000`
2. Check browser console for errors
3. Verify CORS is enabled in backend

**Problem**: CORS errors

**Solution**: Make sure Flask-CORS is installed and the backend is running.

## 🚀 Deployment

### Backend Deployment

For production deployment:

1. Set `debug=False` in `app.py`
2. Use a production WSGI server (Gunicorn, uWSGI)
3. Use PostgreSQL instead of SQLite
4. Set up environment variables for configuration
5. Enable HTTPS

### Frontend Deployment

1. Build and minify assets (optional)
2. Update `API_BASE_URL` to production backend URL
3. Deploy to static hosting (Netlify, Vercel, GitHub Pages)

## 📚 Documentation

- [Backend Documentation](backend/README.md)
- [Frontend Documentation](frontend/README.md)
- [Project Plan](todo-app-plan.md)
- [Quick Reference](QUICK_REFERENCE.md)

## 🤝 Contributing

This is a learning project, but feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📄 License

MIT License - feel free to use this project for learning or as a starting point for your own applications.

## 🎓 Learning Resources

This project demonstrates:
- RESTful API design
- CRUD operations
- Frontend-backend communication
- Responsive web design
- Modern JavaScript (ES6+)
- Flask web framework
- SQLAlchemy ORM
- State management
- Error handling

## 🔮 Future Enhancements

Potential features to add:
- [ ] User authentication
- [ ] Multiple users support
- [ ] Todo categories/tags
- [ ] Due dates and reminders
- [ ] Priority levels
- [ ] Search functionality
- [ ] Drag-and-drop reordering
- [ ] Dark mode
- [ ] Export/import todos
- [ ] Real-time sync with WebSockets

## 👨‍💻 Author

Built as a demonstration of full-stack development with Flask and vanilla JavaScript.

---

**Happy Todo-ing! 📝✨**