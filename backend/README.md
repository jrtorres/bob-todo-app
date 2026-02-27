# Todo App - Flask Backend

This is the backend API server for the Todo application, built with Flask and SQLAlchemy.

## Features

- RESTful API with full CRUD operations
- SQLite database for data persistence
- CORS enabled for frontend communication
- Input validation and error handling
- Automatic database initialization

## Prerequisites

- Python 3.8 or higher
- pip (Python package manager)

## Setup Instructions

### 1. Create Virtual Environment

```bash
cd backend
python -m venv venv
```

### 2. Activate Virtual Environment

**On macOS/Linux:**
```bash
source venv/bin/activate
```

**On Windows:**
```bash
venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Application

```bash
python app.py
```

The server will start on `http://localhost:5000`

## API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/todos` | Get all todos | None |
| GET | `/todos/<id>` | Get single todo | None |
| POST | `/todos` | Create new todo | `{title, description?}` |
| PUT | `/todos/<id>` | Update todo | `{title?, description?, completed?}` |
| DELETE | `/todos/<id>` | Delete todo | None |
| GET | `/health` | Health check | None |

## API Examples

### Create a Todo

```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

### Get All Todos

```bash
curl http://localhost:5000/api/todos
```

### Update a Todo

```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

### Delete a Todo

```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

## Database

- **Type**: SQLite
- **Location**: `todos.db` (created automatically on first run)
- **Schema**: See `models.py` for the Todo model definition

## Project Structure

```
backend/
├── app.py              # Main Flask application
├── models.py           # SQLAlchemy Todo model
├── database.py         # Database initialization
├── requirements.txt    # Python dependencies
└── todos.db           # SQLite database (auto-generated)
```

## Development

The application runs in debug mode by default, which provides:
- Auto-reload on code changes
- Detailed error messages
- Interactive debugger

For production deployment, set `debug=False` in `app.py`.

## Troubleshooting

### Port Already in Use

If port 5000 is already in use, change the port in `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

### Database Issues

To reset the database, simply delete `todos.db` and restart the application.

## License

MIT