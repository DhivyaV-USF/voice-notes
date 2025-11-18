# Voice Notes - Voice-Activated Note-Taking Application

A modern, voice-activated note-taking web application built with Python Flask. Create, edit, and manage notes using speech-to-text functionality or manual typing.

![Voice Notes](https://img.shields.io/badge/python-3.11-blue)
![Flask](https://img.shields.io/badge/flask-3.1-green)
![License](https://img.shields.io/badge/license-MIT-orange)

## Features

✨ **Voice-to-Text**: Use your microphone to dictate notes hands-free  
📝 **Manual Editing**: Type and edit notes traditionally  
🔍 **Smart Search**: Filter notes by title or content  
🎨 **Dark Mode**: Toggle between light and dark themes  
💾 **Auto-Save**: Changes save automatically after 1 second  
📱 **Responsive**: Works on desktop and mobile devices  
⚡ **Fast**: In-memory storage for instant performance  

## Quick Start

### Prerequisites

- Python 3.11 or higher
- Modern web browser with Web Speech API support (Chrome recommended)

### Installation

1. **Install dependencies:**
   ```bash
   pip install flask flask-cors
   ```

2. **Run the application:**
   ```bash
   python app.py
   ```

3. **Open in browser:**
   ```
   http://localhost:5000
   ```

## Running on Replit

If you're using Replit, the default workflow is configured to run a Node.js application. To run the Python Flask version instead:

### Option 1: Manual Launch (Recommended for Testing)

1. **Stop the current workflow** (if running):
   - Click "Stop" in the Workflows pane, or
   - Run: `pkill -f "tsx server/index.ts"` in the Shell

2. **Start the Flask app**:
   ```bash
   python app.py
   ```
   Or use the startup script:
   ```bash
   ./start.sh
   ```

3. **Access the app**: The application will be available at your Replit URL

### Option 2: Configure Workflow (Permanent)

To make Python the default:

1. Open the **Workflows** pane in Replit
2. Click on "Start application" workflow
3. Edit the shell command from `npm run dev` to `python app.py`
4. Save and restart the workflow

**Note**: The Node.js app and Flask app both use port 5000, so you must stop one before starting the other.

## Usage

### Creating Notes

1. Click the **"New"** button in the sidebar
2. Enter a title and content
3. Notes auto-save after you stop typing

### Voice Input

1. Select or create a note
2. Click the **microphone button** at the bottom
3. Start speaking - your words will be transcribed
4. Click again to stop recording

### Managing Notes

- **Search**: Use the search box to filter notes
- **Delete**: Hover over a note card and click the trash icon
- **Theme**: Click the sun/moon icon to toggle dark mode

## Project Structure

```
voice-notes/
├── app.py                 # Flask backend server
├── templates/
│   └── index.html        # Main HTML template
├── static/
│   ├── css/
│   │   └── style.css     # Styling and themes
│   └── js/
│       └── app.js        # Client-side JavaScript
├── README.md             # This file
└── IMPLEMENTATION.md     # Technical documentation
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | Get all notes |
| POST | `/api/notes` | Create a new note |
| GET | `/api/notes/:id` | Get a specific note |
| PATCH | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

## Browser Compatibility

The Web Speech API is required for voice features:

✅ **Supported:**
- Google Chrome 25+
- Microsoft Edge 79+
- Safari 14.1+ (macOS)

❌ **Not Supported:**
- Firefox (Web Speech API not implemented)
- Internet Explorer

The app will still work without voice features in unsupported browsers.

## Configuration

### Port

Change the port in `app.py`:
```python
app.run(host='0.0.0.0', port=5000)
```

### Storage

The application uses in-memory storage by default. Notes are lost when the server restarts.

To add persistent storage, modify the `NoteStorage` class in `app.py` to use a database (SQLite, PostgreSQL, etc.).

## Development

### Running in Debug Mode

Debug mode is enabled by default in `app.py`:
```python
app.run(debug=True)
```

This enables:
- Auto-reload on code changes
- Detailed error messages
- Debug toolbar

### Adding Features

See `IMPLEMENTATION.md` for detailed architecture and implementation guidance.

## Troubleshooting

### Voice Recognition Not Working

1. **Check browser compatibility** - Use Chrome or Edge
2. **Enable microphone** - Grant microphone permissions
3. **HTTPS required** - Some browsers require HTTPS for microphone access

### Notes Not Saving

1. **Check console** - Open browser DevTools (F12) for errors
2. **Network tab** - Verify API requests are succeeding
3. **Server logs** - Check Flask terminal output

### Theme Not Persisting

The theme is saved in browser localStorage. Clear your browser cache if issues persist.

## License

MIT License - feel free to use this project for any purpose.

## Contributing

Contributions welcome! Please feel free to submit a Pull Request.

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using Flask, Vanilla JavaScript, and Web Speech API
