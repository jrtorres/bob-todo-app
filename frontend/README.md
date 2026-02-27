# Todo App - Frontend

A modern, responsive frontend for the Todo application built with vanilla HTML, CSS, and JavaScript.

## Features

- ✨ Clean and modern UI design
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Beautiful animations and transitions
- 🔄 Real-time updates without page refresh
- 🎯 Filter todos by status (All, Active, Completed)
- ✏️ Edit todos with modal dialog
- 🗑️ Delete todos with confirmation
- ✅ Toggle completion status
- 🔔 Toast notifications for user feedback
- 🎭 Empty and loading states
- 🛡️ XSS protection with HTML escaping

## Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Backend API running on `http://localhost:5000`

## Setup Instructions

### Option 1: Open Directly in Browser

Simply open `index.html` in your web browser:

```bash
cd frontend
open index.html  # macOS
# or
start index.html  # Windows
# or
xdg-open index.html  # Linux
```

### Option 2: Use a Local Server (Recommended)

Using Python's built-in HTTP server:

```bash
cd frontend
python -m http.server 8000
```

Then navigate to `http://localhost:8000` in your browser.

Using Node.js http-server (if installed):

```bash
cd frontend
npx http-server -p 8000
```

## Usage

### Adding a Todo

1. Enter a title in the "What needs to be done?" field
2. Optionally add a description
3. Click "Add Todo" or press Enter

### Viewing Todos

- **All**: Shows all todos
- **Active**: Shows only incomplete todos
- **Completed**: Shows only completed todos

### Completing a Todo

Click the checkbox next to a todo to mark it as complete/incomplete.

### Editing a Todo

1. Click the "Edit" button on a todo
2. Modify the title and/or description in the modal
3. Click "Save Changes"

### Deleting a Todo

1. Click the "Delete" button on a todo
2. Confirm the deletion in the dialog

## Project Structure

```
frontend/
├── index.html          # Main HTML structure
├── css/
│   └── styles.css      # All styling and responsive design
├── js/
│   └── app.js          # JavaScript logic and API integration
└── README.md           # This file
```

## API Integration

The frontend communicates with the Flask backend API at `http://localhost:5000/api`.

### API Endpoints Used

- `GET /api/todos` - Fetch all todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

### Configuration

To change the API URL, edit the `API_BASE_URL` constant in `js/app.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- IE11: ❌ Not supported (uses modern ES6+ features)

## Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## Customization

### Colors

Edit CSS variables in `css/styles.css`:

```css
:root {
    --primary-color: #4f46e5;
    --success-color: #10b981;
    --danger-color: #ef4444;
    /* ... more variables */
}
```

### Fonts

Change the font family in `css/styles.css`:

```css
body {
    font-family: 'Your Font', sans-serif;
}
```

## Troubleshooting

### "Failed to load todos" Error

**Cause**: Backend API is not running or not accessible.

**Solution**: 
1. Make sure the Flask backend is running on `http://localhost:5000`
2. Check browser console for CORS errors
3. Verify the API_BASE_URL in `js/app.js`

### CORS Issues

**Cause**: Browser blocking cross-origin requests.

**Solution**: 
- Ensure Flask-CORS is installed and configured in the backend
- Use a local server instead of opening HTML directly

### Todos Not Updating

**Cause**: JavaScript errors or API connection issues.

**Solution**:
1. Open browser DevTools (F12)
2. Check Console tab for errors
3. Check Network tab for failed requests

## Development

### Making Changes

1. Edit the files in your code editor
2. Refresh the browser to see changes
3. Use browser DevTools for debugging

### Adding New Features

The code is well-organized and commented:
- **HTML**: Semantic structure in `index.html`
- **CSS**: Modular styles in `styles.css`
- **JavaScript**: Functions grouped by purpose in `app.js`

## Performance

- Minimal dependencies (no frameworks)
- Optimized CSS with modern features
- Efficient DOM manipulation
- Smooth animations with CSS transitions

## Security

- HTML escaping to prevent XSS attacks
- Input validation on both frontend and backend
- Confirmation dialogs for destructive actions

## License

MIT