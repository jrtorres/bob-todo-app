/*
 * ============================================================================
 * TODO APPLICATION - FRONTEND JAVASCRIPT
 * ============================================================================
 * 
 * This file contains all the JavaScript logic for our todo application.
 * It handles communication with the backend API, manages the application state,
 * and updates the user interface dynamically.
 * 
 * KEY CONCEPTS COVERED:
 * - Async/Await for handling asynchronous operations
 * - Fetch API for making HTTP requests
 * - DOM manipulation for updating the UI
 * - Event handling for user interactions
 * - Error handling with try-catch blocks
 * - State management with JavaScript variables
 * 
 * ============================================================================
 */

// ============================================================================
// CONFIGURATION
// ============================================================================

/**
 * API_BASE_URL: The base URL for our backend API
 *
 * This constant defines where our Flask backend server is running.
 * All API requests will be made to endpoints under this URL.
 * For example: http://localhost:5005/api/todos
 */
const API_BASE_URL = 'http://localhost:5005/api';

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

/**
 * Application State Variables
 * 
 * These variables store the current state of our application:
 * 
 * - todos: An array that holds all todo items fetched from the server
 * - currentFilter: Tracks which filter is active ('all', 'active', or 'completed')
 * - editingTodoId: Stores the ID of the todo being edited (null when not editing)
 * 
 * WHY WE NEED STATE:
 * State allows us to keep track of data and user interactions without
 * constantly querying the server. This makes the app faster and more responsive.
 */
let todos = [];
let currentFilter = 'all';
let editingTodoId = null;

// ============================================================================
// DOM ELEMENT REFERENCES
// ============================================================================

/**
 * Caching DOM Elements
 * 
 * We store references to frequently used HTML elements in variables.
 * This is more efficient than searching for them every time we need them.
 * 
 * WHY THIS MATTERS:
 * - Improves performance (searching the DOM is slow)
 * - Makes code more readable
 * - Prevents typos in element IDs
 */
const todoForm = document.getElementById('todo-form');
const todoTitle = document.getElementById('todo-title');
const todoDescription = document.getElementById('todo-description');
const todosContainer = document.getElementById('todos-container');
const emptyState = document.getElementById('empty-state');
const loadingState = document.getElementById('loading-state');
const filterButtons = document.querySelectorAll('.filter-btn');
const editModal = document.getElementById('edit-modal');
const editForm = document.getElementById('edit-form');
const editTitle = document.getElementById('edit-title');
const editDescription = document.getElementById('edit-description');
const closeModalBtn = document.getElementById('close-modal');
const cancelEditBtn = document.getElementById('cancel-edit');
const toast = document.getElementById('toast');

// ============================================================================
// API FUNCTIONS
// ============================================================================
/*
 * These functions handle communication with our Flask backend API.
 * They use the Fetch API and async/await for making HTTP requests.
 * 
 * WHAT IS ASYNC/AWAIT?
 * - async: Marks a function as asynchronous (it returns a Promise)
 * - await: Pauses execution until a Promise resolves
 * - This makes asynchronous code look and behave like synchronous code
 * 
 * WHY USE ASYNC/AWAIT?
 * - Makes code easier to read and understand
 * - Better error handling with try-catch
 * - Avoids "callback hell" (nested callbacks)
 * 
 * EXAMPLE WITHOUT ASYNC/AWAIT (callback style):
 * fetch(url).then(response => {
 *     return response.json();
 * }).then(data => {
 *     console.log(data);
 * }).catch(error => {
 *     console.error(error);
 * });
 * 
 * SAME EXAMPLE WITH ASYNC/AWAIT:
 * try {
 *     const response = await fetch(url);
 *     const data = await response.json();
 *     console.log(data);
 * } catch (error) {
 *     console.error(error);
 * }
 */

/**
 * fetchTodos - Retrieves all todos from the backend
 * 
 * WHAT IT DOES:
 * 1. Shows a loading indicator
 * 2. Makes a GET request to /api/todos
 * 3. Converts the response to JSON
 * 4. Updates our local todos array
 * 5. Re-renders the UI with the new data
 * 
 * ERROR HANDLING:
 * - try: Attempts to execute the code
 * - catch: Runs if an error occurs (network failure, server error, etc.)
 * - finally: Always runs, regardless of success or failure
 * 
 * WHY USE TRY-CATCH-FINALLY?
 * - Prevents the app from crashing when errors occur
 * - Allows us to show user-friendly error messages
 * - Ensures cleanup code (like hiding loading state) always runs
 */
async function fetchTodos() {
    try {
        // Show loading indicator to user
        showLoading(true);
        
        // Make HTTP GET request to fetch todos
        // await pauses here until the server responds
        const response = await fetch(`${API_BASE_URL}/todos`);
        
        // Check if the request was successful (status code 200-299)
        // If not, throw an error to jump to the catch block
        if (!response.ok) {
            throw new Error('Failed to fetch todos');
        }
        
        // Parse the JSON response body
        // await pauses here until JSON parsing is complete
        todos = await response.json();
        
        // Update the UI with the fetched todos
        renderTodos();
        
        // Update the count badges on filter buttons
        updateCounts();
        
    } catch (error) {
        // This block runs if ANY error occurs above
        console.error('Error fetching todos:', error);
        
        // Show user-friendly error message
        showToast('Failed to load todos. Please check if the backend is running.', 'error');
        
    } finally {
        // This ALWAYS runs, whether successful or not
        // Ensures loading indicator is hidden
        showLoading(false);
    }
}

/**
 * createTodo - Creates a new todo item
 * 
 * @param {string} title - The todo title (required)
 * @param {string} description - The todo description (optional)
 * 
 * WHAT IT DOES:
 * 1. Makes a POST request to /api/todos with the todo data
 * 2. Sends data as JSON in the request body
 * 3. Adds the new todo to our local array
 * 4. Updates the UI
 * 
 * HTTP METHODS:
 * - GET: Retrieve data (read)
 * - POST: Create new data (create)
 * - PUT: Update existing data (update)
 * - DELETE: Remove data (delete)
 * 
 * WHY SEND JSON?
 * - JSON is a standard format for data exchange
 * - Easy to parse on both frontend and backend
 * - Supports complex data structures
 */
async function createTodo(title, description) {
    try {
        // Make HTTP POST request with todo data
        const response = await fetch(`${API_BASE_URL}/todos`, {
            method: 'POST',  // Specify we're creating new data
            headers: {
                // Tell server we're sending JSON data
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                // Convert JavaScript object to JSON string
                title: title.trim(),  // Remove whitespace
                description: description.trim() || null,  // Use null if empty
            }),
        });
        
        // Check for errors
        if (!response.ok) {
            // Try to get error message from server
            const error = await response.json();
            throw new Error(error.error || 'Failed to create todo');
        }
        
        // Get the newly created todo from server response
        const newTodo = await response.json();
        
        // Add to beginning of array (newest first)
        // unshift() adds to start, push() adds to end
        todos.unshift(newTodo);
        
        // Update UI to show new todo
        renderTodos();
        updateCounts();
        
        // Show success message
        showToast('Todo created successfully!', 'success');
        
        // Clear the form inputs
        todoForm.reset();
        
    } catch (error) {
        console.error('Error creating todo:', error);
        showToast(error.message, 'error');
    }
}

/**
 * updateTodo - Updates an existing todo
 * 
 * @param {number} id - The ID of the todo to update
 * @param {object} updates - Object containing fields to update
 * 
 * WHAT IT DOES:
 * 1. Makes a PUT request to /api/todos/:id
 * 2. Sends only the fields that need updating
 * 3. Updates our local copy of the todo
 * 4. Re-renders the UI
 * 
 * PARTIAL UPDATES:
 * We can update just one field (like 'completed') without
 * sending all the todo data. The backend merges the changes.
 */
async function updateTodo(id, updates) {
    try {
        // Make HTTP PUT request to update specific todo
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'PUT',  // PUT is used for updates
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updates),  // Send only changed fields
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to update todo');
        }
        
        // Get updated todo from server
        const updatedTodo = await response.json();
        
        // Find and replace the old todo in our array
        // findIndex() returns the position of the matching item
        const index = todos.findIndex(t => t.id === id);
        if (index !== -1) {
            // Replace old todo with updated version
            todos[index] = updatedTodo;
        }
        
        // Update UI
        renderTodos();
        updateCounts();
        showToast('Todo updated successfully!', 'success');
        
    } catch (error) {
        console.error('Error updating todo:', error);
        showToast(error.message, 'error');
    }
}

/**
 * deleteTodo - Deletes a todo
 * 
 * @param {number} id - The ID of the todo to delete
 * 
 * WHAT IT DOES:
 * 1. Shows confirmation dialog
 * 2. Makes a DELETE request to /api/todos/:id
 * 3. Removes todo from local array
 * 4. Updates UI
 * 
 * USER CONFIRMATION:
 * We ask for confirmation before deleting to prevent accidents.
 * confirm() shows a browser dialog and returns true/false.
 */
async function deleteTodo(id) {
    // Show confirmation dialog
    // If user clicks "Cancel", return early (do nothing)
    if (!confirm('Are you sure you want to delete this todo?')) {
        return;
    }
    
    try {
        // Make HTTP DELETE request
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'DELETE',
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to delete todo');
        }
        
        // Remove todo from our local array
        // filter() creates a new array excluding the deleted todo
        todos = todos.filter(t => t.id !== id);
        
        // Update UI
        renderTodos();
        updateCounts();
        showToast('Todo deleted successfully!', 'success');
        
    } catch (error) {
        console.error('Error deleting todo:', error);
        showToast(error.message, 'error');
    }
}

/**
 * toggleTodoComplete - Toggles a todo's completion status
 * 
 * @param {number} id - The ID of the todo
 * @param {boolean} completed - New completion status
 * 
 * This is a convenience function that calls updateTodo()
 * with just the completed field.
 */
async function toggleTodoComplete(id, completed) {
    await updateTodo(id, { completed });
}

// ============================================================================
// UI FUNCTIONS
// ============================================================================
/*
 * These functions handle updating the user interface.
 * They manipulate the DOM (Document Object Model) to show/hide elements,
 * create HTML, and respond to user actions.
 * 
 * DOM MANIPULATION:
 * The DOM is a tree structure representing the HTML document.
 * JavaScript can read and modify this structure to update what users see.
 */

/**
 * renderTodos - Renders the todo list based on current filter
 * 
 * WHAT IT DOES:
 * 1. Gets filtered todos based on current filter
 * 2. Shows empty state if no todos
 * 3. Creates HTML for each todo
 * 4. Inserts HTML into the page
 * 5. Attaches event listeners to new elements
 * 
 * WHY RE-RENDER?
 * Instead of manually updating individual elements, we regenerate
 * the entire list. This is simpler and prevents inconsistencies.
 */
function renderTodos() {
    // Get todos matching current filter
    const filteredTodos = getFilteredTodos();
    
    // If no todos, show empty state message
    if (filteredTodos.length === 0) {
        todosContainer.innerHTML = '';  // Clear container
        emptyState.style.display = 'block';  // Show empty message
        return;  // Exit function early
    }
    
    // Hide empty state
    emptyState.style.display = 'none';
    
    // Create HTML for all todos
    // map() transforms each todo into HTML string
    // join('') combines all strings into one
    todosContainer.innerHTML = filteredTodos.map(todo => createTodoElement(todo)).join('');
    
    // Attach event listeners to newly created elements
    // (Event listeners don't survive innerHTML replacement)
    attachTodoEventListeners();
}

/**
 * createTodoElement - Creates HTML for a single todo
 * 
 * @param {object} todo - The todo object
 * @returns {string} HTML string for the todo
 * 
 * TEMPLATE LITERALS:
 * We use backticks (`) for multi-line strings with embedded expressions.
 * ${expression} inserts the value of expression into the string.
 * 
 * SECURITY NOTE:
 * We use escapeHtml() to prevent XSS (Cross-Site Scripting) attacks.
 * Never insert user input directly into HTML without escaping!
 */
function createTodoElement(todo) {
    // Format the creation date
    const date = new Date(todo.created_at);
    const formattedDate = date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    // Return HTML string using template literal
    return `
        <div class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
            <div class="todo-header">
                <input 
                    type="checkbox" 
                    class="todo-checkbox" 
                    ${todo.completed ? 'checked' : ''}
                    data-id="${todo.id}"
                >
                <div class="todo-content">
                    <h3 class="todo-title">${escapeHtml(todo.title)}</h3>
                    ${todo.description ? `<p class="todo-description">${escapeHtml(todo.description)}</p>` : ''}
                </div>
            </div>
            <div class="todo-meta">
                <span class="todo-date">📅 ${formattedDate}</span>
                <div class="todo-actions">
                    <button class="action-btn edit-btn" data-id="${todo.id}">
                        ✏️ Edit
                    </button>
                    <button class="action-btn delete-btn" data-id="${todo.id}">
                        🗑️ Delete
                    </button>
                </div>
            </div>
        </div>
    `;
}

/**
 * attachTodoEventListeners - Attaches event listeners to todo elements
 * 
 * WHAT IT DOES:
 * Finds all checkboxes, edit buttons, and delete buttons,
 * and attaches click/change handlers to them.
 * 
 * WHY NEEDED:
 * When we use innerHTML to create elements, any previous event
 * listeners are lost. We need to re-attach them.
 * 
 * EVENT DELEGATION ALTERNATIVE:
 * We could use event delegation (one listener on parent) instead,
 * but this approach is more explicit and easier to understand.
 */
function attachTodoEventListeners() {
    // Attach listeners to all checkboxes
    // querySelectorAll() returns all matching elements
    // forEach() loops through each element
    document.querySelectorAll('.todo-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            // Get todo ID from data attribute
            const id = parseInt(e.target.dataset.id);
            // Toggle completion status
            toggleTodoComplete(id, e.target.checked);
        });
    });
    
    // Attach listeners to edit buttons
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            openEditModal(id);
        });
    });
    
    // Attach listeners to delete buttons
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            deleteTodo(id);
        });
    });
}

/**
 * getFilteredTodos - Returns todos based on current filter
 * 
 * @returns {array} Filtered array of todos
 * 
 * ARRAY FILTER METHOD:
 * filter() creates a new array with elements that pass a test.
 * The test is a function that returns true/false for each element.
 * 
 * EXAMPLE:
 * [1, 2, 3, 4].filter(n => n > 2)  // Returns [3, 4]
 */
function getFilteredTodos() {
    switch (currentFilter) {
        case 'active':
            // Return only incomplete todos
            return todos.filter(t => !t.completed);
        case 'completed':
            // Return only completed todos
            return todos.filter(t => t.completed);
        default:
            // Return all todos
            return todos;
    }
}

/**
 * updateCounts - Updates the count badges on filter buttons
 * 
 * WHAT IT DOES:
 * Counts todos in each category and updates the badge numbers.
 * This gives users quick feedback about their todo status.
 */
function updateCounts() {
    const allCount = todos.length;
    const activeCount = todos.filter(t => !t.completed).length;
    const completedCount = todos.filter(t => t.completed).length;
    
    // Update text content of count elements
    document.getElementById('count-all').textContent = allCount;
    document.getElementById('count-active').textContent = activeCount;
    document.getElementById('count-completed').textContent = completedCount;
}

/**
 * showLoading - Shows or hides the loading indicator
 * 
 * @param {boolean} show - Whether to show (true) or hide (false)
 * 
 * LOADING STATES:
 * Showing a loading indicator improves user experience by:
 * - Indicating that something is happening
 * - Preventing confusion during slow network requests
 * - Making the app feel more responsive
 */
function showLoading(show) {
    loadingState.style.display = show ? 'block' : 'none';
    if (show) {
        // Hide other states when loading
        emptyState.style.display = 'none';
        todosContainer.innerHTML = '';
    }
}

/**
 * showToast - Displays a temporary notification message
 * 
 * @param {string} message - The message to display
 * @param {string} type - Message type: 'success' or 'error'
 * 
 * TOAST NOTIFICATIONS:
 * Brief messages that appear temporarily to give feedback.
 * Named after "toast" popping up from a toaster!
 * 
 * TIMEOUT:
 * setTimeout() executes code after a delay (in milliseconds).
 * 3000ms = 3 seconds
 */
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    // Hide toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

/**
 * openEditModal - Opens the edit modal with todo data
 * 
 * @param {number} id - The ID of the todo to edit
 * 
 * MODALS:
 * Overlay dialogs that focus user attention on a specific task.
 * We populate the form with existing todo data for editing.
 */
function openEditModal(id) {
    // Find the todo in our array
    const todo = todos.find(t => t.id === id);
    if (!todo) return;  // Exit if not found
    
    // Store ID for later use
    editingTodoId = id;
    
    // Populate form fields with todo data
    editTitle.value = todo.title;
    editDescription.value = todo.description || '';
    
    // Show modal by adding 'active' class
    editModal.classList.add('active');
}

/**
 * closeEditModal - Closes the edit modal
 * 
 * CLEANUP:
 * We reset the form and clear the editing ID to prevent
 * stale data from affecting future edits.
 */
function closeEditModal() {
    editingTodoId = null;
    editForm.reset();
    editModal.classList.remove('active');
}

/**
 * escapeHtml - Escapes HTML special characters
 * 
 * @param {string} text - Text to escape
 * @returns {string} Escaped text safe for HTML
 * 
 * XSS PREVENTION:
 * This prevents Cross-Site Scripting attacks by converting
 * special characters to HTML entities.
 * 
 * EXAMPLE:
 * escapeHtml('<script>alert("XSS")</script>')
 * Returns: '<script>alert("XSS")</script>'
 * 
 * HOW IT WORKS:
 * 1. Create a temporary div element
 * 2. Set its textContent (browser auto-escapes)
 * 3. Read back the escaped HTML
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================================================
// EVENT LISTENERS
// ============================================================================
/*
 * Event listeners respond to user interactions like clicks, form submissions,
 * and keyboard input. They connect user actions to our functions.
 * 
 * EVENT OBJECT:
 * When an event occurs, the browser creates an event object (e) containing
 * information about the event (which element, mouse position, key pressed, etc.)
 */

/**
 * Todo Form Submission Handler
 * 
 * Triggered when user submits the "add todo" form.
 * 
 * e.preventDefault():
 * Prevents the default form submission behavior (page reload).
 * We handle submission with JavaScript instead.
 */
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();  // Stop page reload
    
    // Get form values
    const title = todoTitle.value.trim();
    const description = todoDescription.value.trim();
    
    // Validate title
    if (!title) {
        showToast('Please enter a title', 'error');
        return;
    }
    
    // Create the todo
    createTodo(title, description);
});

/**
 * Filter Button Click Handlers
 * 
 * Triggered when user clicks a filter button (All, Active, Completed).
 * Updates the active filter and re-renders the todo list.
 */
filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Get filter value from data attribute
        const filter = e.currentTarget.dataset.filter;
        
        // Update active state visually
        filterButtons.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        
        // Update filter and re-render
        currentFilter = filter;
        renderTodos();
    });
});

/**
 * Edit Form Submission Handler
 * 
 * Triggered when user submits the edit modal form.
 * Updates the todo with new values.
 */
editForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = editTitle.value.trim();
    const description = editDescription.value.trim();
    
    if (!title) {
        showToast('Please enter a title', 'error');
        return;
    }
    
    // Update the todo
    updateTodo(editingTodoId, {
        title,
        description: description || null,
    });
    
    closeEditModal();
});

/**
 * Modal Close Button Handlers
 * 
 * Multiple ways to close the modal for better UX.
 */
closeModalBtn.addEventListener('click', closeEditModal);
cancelEditBtn.addEventListener('click', closeEditModal);

/**
 * Click Outside Modal Handler
 * 
 * Closes modal when user clicks the dark overlay (not the modal content).
 * e.target is the element that was clicked.
 */
editModal.addEventListener('click', (e) => {
    if (e.target === editModal) {
        closeEditModal();
    }
});

/**
 * Escape Key Handler
 * 
 * Closes modal when user presses Escape key.
 * This is a common UX pattern that users expect.
 */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && editModal.classList.contains('active')) {
        closeEditModal();
    }
});

// ============================================================================
// APPLICATION INITIALIZATION
// ============================================================================

/**
 * DOMContentLoaded Event
 * 
 * This event fires when the HTML document has been completely loaded
 * and parsed, but before images and stylesheets finish loading.
 * 
 * WHY WAIT FOR THIS EVENT?
 * We need to ensure all HTML elements exist before we try to access them.
 * If we run our code too early, getElementById() might return null.
 * 
 * INITIALIZATION STEPS:
 * 1. Log that app is starting (helpful for debugging)
 * 2. Fetch initial todos from server
 * 3. Render them on the page
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Todo App initialized');
    console.log('API Base URL:', API_BASE_URL);
    
    // Fetch and display todos
    fetchTodos();
});

/*
 * ============================================================================
 * END OF FILE
 * ============================================================================
 * 
 * SUMMARY OF KEY CONCEPTS:
 * 
 * 1. ASYNC/AWAIT: Makes asynchronous code easier to read and write
 * 2. FETCH API: Modern way to make HTTP requests
 * 3. ERROR HANDLING: Try-catch blocks prevent crashes and show user-friendly errors
 * 4. STATE MANAGEMENT: Variables track application data and UI state
 * 5. DOM MANIPULATION: JavaScript updates HTML dynamically
 * 6. EVENT LISTENERS: Respond to user interactions
 * 7. SECURITY: HTML escaping prevents XSS attacks
 * 
 * LEARNING RESOURCES:
 * - MDN Web Docs: https://developer.mozilla.org
 * - JavaScript.info: https://javascript.info
 * - Async/Await: https://javascript.info/async-await
 * - Fetch API: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API
 * 
 * ============================================================================
 */

// Made with Bob
