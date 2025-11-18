# Voice Notes - Project Files Documentation

This document provides a comprehensive overview of all project files, their purposes, and how they work together.

## 📁 Project Structure

```
voice-notes/
├── app.py                    # Flask backend server (main application)
├── start.sh                  # Startup script for Flask app
├── templates/                # Jinja2 HTML templates
│   └── index.html           # Main application page
├── static/                   # Static assets (CSS, JavaScript)
│   ├── css/
│   │   └── style.css        # Application styling and themes
│   └── js/
│       └── app.js           # Client-side JavaScript logic
├── README.md                # User documentation and quick start guide
├── IMPLEMENTATION.md        # Technical implementation details
└── PROJECT_FILES.md         # This file - project files reference
```

---

## 🐍 Backend Files

### `app.py` (150 lines)

**Purpose**: Main Flask application server providing REST API and serving HTML templates.

**Key Components**:
- `Note` dataclass - Data model for notes
- `NoteStorage` class - In-memory storage implementation
- Flask routes - API endpoints for CRUD operations
- CORS configuration - Allows cross-origin requests

**API Endpoints**:
```python
GET    /                    # Serve main HTML page
GET    /api/notes           # List all notes
POST   /api/notes           # Create new note
GET    /api/notes/:id       # Get specific note
PATCH  /api/notes/:id       # Update note
DELETE /api/notes/:id       # Delete note
```

**Dependencies**:
- Flask 3.1.2
- Flask-CORS
- Python standard library (uuid, datetime, dataclasses)

**Running**:
```bash
python app.py
```

---

### `start.sh` (4 lines)

**Purpose**: Shell script to start the Flask application.

**Usage**:
```bash
chmod +x start.sh
./start.sh
```

**Contents**:
```bash
#!/bin/bash
echo "Starting Voice Notes Flask application..."
python app.py
```

---

## 🎨 Frontend Files

### `templates/index.html` (120 lines)

**Purpose**: Main HTML template rendered by Flask using Jinja2 template engine.

**Structure**:
```html
<div class="app-container">
    <aside class="sidebar">         <!-- Notes list, search, theme toggle -->
    <main class="main-content">     <!-- Note editor or empty state -->
</div>
<div class="voice-control">          <!-- Microphone button and indicator -->
<div class="toast">                  <!-- Notification messages -->
```

**Features**:
- Semantic HTML5 structure
- SVG icons (inline for performance)
- data-testid attributes for testing
- Jinja2 url_for() for asset loading

**Template Variables**:
- Uses Flask's `url_for()` to reference static files
- No server-side data injection (all loaded via API)

---

### `static/css/style.css` (400 lines)

**Purpose**: Complete application styling with theme support and responsive design.

**Design System**:
```css
:root {
    /* Colors (HSL format) */
    --primary: 262 83% 58%;           /* Purple brand color */
    --background: 0 0% 100%;          /* White */
    --foreground: 0 0% 9%;            /* Dark text */
    
    /* Spacing */
    --spacing-sm: 0.5rem;             /* 8px */
    --spacing-md: 1rem;               /* 16px */
    --spacing-lg: 1.5rem;             /* 24px */
    
    /* Borders */
    --radius: 0.5rem;                 /* 8px */
}

[data-theme="dark"] {
    /* Dark theme overrides */
}
```

**Key Features**:
- CSS custom properties for theming
- Flexbox layout system
- Smooth transitions and animations
- Responsive breakpoints (768px)
- Custom scrollbar styling
- Pulsing animations for voice recording

**Animations**:
- `@keyframes pulse` - Audio bars during recording
- `@keyframes recordPulse` - Microphone button pulse

---

### `static/js/app.js` (250 lines)

**Purpose**: Client-side application logic, API communication, and voice recognition.

**Architecture**:
```javascript
class VoiceNotesApp {
    constructor() {
        this.notes = [];              // Local note cache
        this.activeNote = null;       // Currently edited note
        this.recognition = null;      // Web Speech API instance
        this.saveTimeout = null;      // Debounce timer
    }
}
```

**Key Methods**:

| Method | Purpose |
|--------|---------|
| `initVoiceRecognition()` | Set up Web Speech API |
| `loadNotes()` | Fetch notes from API |
| `renderNotes()` | Update sidebar UI |
| `selectNote(id)` | Switch active note |
| `createNewNote()` | POST to create note |
| `saveNote()` | PATCH to update note (debounced) |
| `deleteNote(id)` | DELETE note with confirmation |
| `toggleVoiceRecording()` | Start/stop speech recognition |
| `toggleTheme()` | Switch light/dark mode |
| `showToast(msg)` | Display notification |

**API Communication**:
```javascript
// Fetch notes
const response = await fetch('/api/notes');
const notes = await response.json();

// Create note
const response = await fetch('/api/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content })
});

// Update note (auto-save)
const response = await fetch(`/api/notes/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content })
});
```

**Voice Recognition**:
```javascript
this.recognition = new SpeechRecognition();
this.recognition.continuous = true;
this.recognition.interimResults = true;

this.recognition.onresult = (event) => {
    // Append final transcripts to note content
};
```

---

## 📖 Documentation Files

### `README.md` (200 lines)

**Purpose**: User-facing documentation with quick start guide and usage instructions.

**Sections**:
1. Features overview
2. Installation and setup
3. Usage instructions
4. API reference
5. Browser compatibility
6. Troubleshooting
7. License and contributing

**Target Audience**: End users, developers setting up the application

---

### `IMPLEMENTATION.md` (600 lines)

**Purpose**: Technical documentation for developers and maintainers.

**Sections**:
1. Architecture overview
2. Backend implementation details
3. Frontend implementation details
4. Data flow diagrams
5. Voice recognition integration
6. Styling system documentation
7. Testing guidelines
8. Future enhancements

**Target Audience**: Developers, contributors, technical reviewers

---

### `PROJECT_FILES.md` (This file)

**Purpose**: Complete reference of all project files and their relationships.

**Sections**:
- Project structure overview
- Detailed file descriptions
- Code snippets and examples
- Dependency information
- Configuration notes

**Target Audience**: Developers, code reviewers, onboarding engineers

---

## 🔧 Configuration Files

### `.replit` (Generated by Replit)

**Purpose**: Replit-specific configuration for running the application.

**Important Fields**:
```toml
run = "python app.py"              # Command to start app
modules = ["python-3.11"]          # Required modules

[[ports]]
localPort = 5000                   # Flask port
externalPort = 80                  # Public port
```

**Note**: To run the Python application instead of the default Node.js setup, update the workflow in the Replit UI:

1. Open the **Workflows** pane
2. Edit "Start application" workflow
3. Change the shell command from `npm run dev` to `python app.py` or `./start.sh`
4. Save and restart the workflow

---

## 📦 Dependencies

### Python Requirements

| Package | Version | Purpose |
|---------|---------|---------|
| Flask | 3.1.2 | Web framework |
| Flask-CORS | 6.0.1 | CORS support |

**Installation**:
```bash
pip install flask flask-cors
```

Or using UV (Replit's package manager):
```bash
uv add flask flask-cors
```

---

## 🚀 Running the Application

### Method 1: Direct Python

```bash
python app.py
```

Application will be available at `http://localhost:5000`

### Method 2: Startup Script

```bash
chmod +x start.sh
./start.sh
```

### Method 3: Replit Workflow

1. Configure workflow to run `python app.py`
2. Click "Run" button in Replit UI
3. Application auto-starts on port 5000

---

## 🧪 Testing

### Manual Testing

1. **Open browser**: Navigate to `http://localhost:5000`
2. **Create note**: Click "New" button
3. **Voice test**: Click microphone (Chrome/Edge only)
4. **Edit note**: Type in title/content
5. **Auto-save**: Wait 1 second, verify "Saved" status
6. **Search**: Use search box to filter notes
7. **Delete**: Hover over note card, click trash icon
8. **Theme**: Toggle light/dark mode

### API Testing

```bash
# List notes
curl http://localhost:5000/api/notes

# Create note
curl -X POST http://localhost:5000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title": "Test", "content": "Hello"}'

# Update note
curl -X PATCH http://localhost:5000/api/notes/<id> \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated"}'

# Delete note
curl -X DELETE http://localhost:5000/api/notes/<id>
```

### Automated Testing

See `IMPLEMENTATION.md` for test IDs and Playwright/Selenium setup.

---

## 📊 File Statistics

| Category | Files | Lines | Size |
|----------|-------|-------|------|
| Backend | 2 | ~155 | ~5 KB |
| Frontend HTML | 1 | ~120 | ~4 KB |
| Frontend CSS | 1 | ~400 | ~12 KB |
| Frontend JS | 1 | ~250 | ~8 KB |
| Documentation | 3 | ~1400 | ~50 KB |
| **Total** | **8** | **~2325** | **~79 KB** |

---

## 🔗 File Dependencies

```
app.py
  └── templates/index.html
        ├── static/css/style.css
        └── static/js/app.js
              └── Web Speech API (browser)

start.sh
  └── app.py
```

---

## 🎯 Entry Points

1. **Development**: `python app.py` → http://localhost:5000
2. **Production**: Use WSGI server (gunicorn, uWSGI)
   ```bash
   gunicorn -w 4 -b 0.0.0.0:5000 app:app
   ```

---

## 📝 Notes

- **Storage**: Currently in-memory (data lost on restart)
- **Port**: Flask runs on port 5000 by default
- **Debug Mode**: Enabled in `app.py` (auto-reload)
- **Browser**: Best experience in Chrome/Edge (Web Speech API)
- **Theme**: Persists in localStorage
- **API**: RESTful JSON endpoints

---

## 🔄 Recent Changes

**November 18, 2025**:
- Complete rebuild in Python from TypeScript/React
- Flask backend with in-memory storage
- Vanilla JavaScript frontend (no frameworks)
- Added comprehensive documentation (README, IMPLEMENTATION, PROJECT_FILES)
- Created startup script (`start.sh`)

---

## 📚 Related Documentation

- **README.md**: Quick start and user guide
- **IMPLEMENTATION.md**: Architecture and technical details
- **Flask Docs**: https://flask.palletsprojects.com/
- **Web Speech API**: https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API

---

**Last Updated**: November 18, 2025  
**Version**: 1.0.0 (Python Edition)  
**Total Files**: 8 core files + documentation
