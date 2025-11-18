# Voice Notes - Quick Start Guide

## 🚀 Start the Python Application

Since this Replit is currently configured for Node.js, follow these steps to run the Python Flask version:

### Step 1: Stop the Default Workflow

The Node.js workflow is currently running on port 5000. Stop it first:

**Option A** - Via Replit UI:
1. Open the Workflows pane
2. Find "Start application"  
3. Click "Stop"

**Option B** - Via Shell:
```bash
pkill -f "tsx server/index.ts"
```

### Step 2: Start the Flask App

Run the Flask application:

```bash
python app.py
```

You should see:
```
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://127.0.0.1:5000
```

### Step 3: Access the Application

- **Local**: http://localhost:5000
- **Replit**: Your Replit webview URL

## ✅ Verify It's Working

### Test the API

Open a new Shell tab and run:

```bash
# List notes (should show welcome note)
curl http://localhost:5000/api/notes

# Create a note
curl -X POST http://localhost:5000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title": "My First Note", "content": "Hello World!"}'
```

### Test the UI

1. Open the webview
2. Click "New" to create a note
3. Type a title and content
4. Wait 1 second - you'll see "Saved" status
5. Click the microphone to test voice (Chrome/Edge only)
6. Toggle theme with the sun/moon button

## 🔧 Make Python the Default (Optional)

To permanently switch to Python:

1. Open **Workflows** pane in Replit
2. Click "Start application" workflow
3. Edit the shell command:
   - **From**: `npm run dev`
   - **To**: `python app.py` or `./start.sh`
4. Save and restart

## 📋 Features Checklist

After starting the app, verify these features work:

- [ ] Main page loads with sidebar and voice control bar
- [ ] Welcome note appears in sidebar
- [ ] Click "New" creates a blank note
- [ ] Typing in title/content auto-saves (1 second delay)
- [ ] Search box filters notes
- [ ] Delete button (trash icon on hover) removes notes
- [ ] Theme toggle switches light/dark mode
- [ ] Microphone button shows "Voice not available" or enables recording

## 🐛 Troubleshooting

**App won't start?**
- Check Python is installed: `python --version` (should be 3.11+)
- Check Flask is installed: `pip list | grep Flask`
- Install if missing: `pip install flask flask-cors`

**Port 5000 in use?**
- Stop Node.js workflow first (see Step 1)
- Check what's using port: `lsof -i :5000`

**Voice not working?**
- Use Chrome or Edge browser
- Grant microphone permissions
- HTTPS may be required in some browsers

**Theme not saving?**
- Check browser localStorage is enabled
- Try clearing cache and reload

## 📚 Next Steps

- Read **README.md** for full documentation
- See **IMPLEMENTATION.md** for technical details
- Check **PROJECT_FILES.md** for file reference

---

**Need Help?** All files are documented in README.md and IMPLEMENTATION.md
