# Todo App - Quick Reference Guide

## Project Structure
```
bob-todo-app/
├── backend/          # Flask API server
├── frontend/         # HTML/CSS/JS client
└── README.md         # Setup instructions
```

## API Endpoints Summary

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/todos` | List all todos |
| GET | `/api/todos/<id>` | Get one todo |
| POST | `/api/todos` | Create todo |
| PUT | `/api/todos/<id>` | Update todo |
| DELETE | `/api/todos/<id>` | Delete todo |

## Database Schema
```sql
todos (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT 0,
  created_at TIMESTAMP
)
```

## Tech Stack
- **Backend**: Flask + SQLAlchemy + SQLite
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Communication**: REST API with JSON

## Quick Start Commands

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

### Frontend
```bash
cd frontend
python -m http.server 8000
# Or just open index.html in browser
```

## Key Files to Create

### Backend (3 files)
1. `app.py` - Flask routes and API logic
2. `models.py` - Database model
3. `requirements.txt` - Dependencies

### Frontend (3 files)
1. `index.html` - UI structure
2. `css/style.css` - Styling
3. `js/app.js` - API calls and interactions

## Implementation Order
1. ✅ Plan created
2. ⏳ Backend setup (models, routes, config)
3. ⏳ Frontend UI (HTML, CSS)
4. ⏳ Frontend logic (JavaScript API integration)
5. ⏳ Testing and refinement

---

See [`todo-app-plan.md`](todo-app-plan.md) for complete details.