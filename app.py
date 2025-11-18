"""
Voice Notes - A voice-activated note-taking application built with Flask.
Main application entry point.
"""

from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
from datetime import datetime
import uuid
from typing import Dict, List, Optional
from dataclasses import dataclass, asdict
import json

app = Flask(__name__)
CORS(app)

# Configure Flask
app.config['SECRET_KEY'] = 'dev-secret-key-change-in-production'
app.config['JSON_SORT_KEYS'] = False


@dataclass
class Note:
    """Note data model."""
    id: str
    title: str
    content: str
    created_at: str
    updated_at: str

    def to_dict(self):
        """Convert note to dictionary."""
        return asdict(self)


class NoteStorage:
    """In-memory storage for notes."""
    
    def __init__(self):
        self.notes: Dict[str, Note] = {}
    
    def create(self, title: str = "", content: str = "") -> Note:
        """Create a new note."""
        note_id = str(uuid.uuid4())
        now = datetime.utcnow().isoformat() + 'Z'
        
        if not title:
            title = "Untitled Note"
        
        note = Note(
            id=note_id,
            title=title,
            content=content,
            created_at=now,
            updated_at=now
        )
        self.notes[note_id] = note
        return note
    
    def get_all(self) -> List[Note]:
        """Get all notes sorted by updated_at descending."""
        notes_list = list(self.notes.values())
        return sorted(notes_list, key=lambda n: n.updated_at, reverse=True)
    
    def get_by_id(self, note_id: str) -> Optional[Note]:
        """Get a note by ID."""
        return self.notes.get(note_id)
    
    def update(self, note_id: str, title: Optional[str] = None, 
               content: Optional[str] = None) -> Optional[Note]:
        """Update a note."""
        note = self.notes.get(note_id)
        if not note:
            return None
        
        if title is not None:
            note.title = title
        if content is not None:
            note.content = content
        
        note.updated_at = datetime.utcnow().isoformat() + 'Z'
        return note
    
    def delete(self, note_id: str) -> bool:
        """Delete a note."""
        if note_id in self.notes:
            del self.notes[note_id]
            return True
        return False


# Initialize storage
storage = NoteStorage()


# Routes
@app.route('/')
def index():
    """Render the main page."""
    return render_template('index.html')


@app.route('/api/notes', methods=['GET'])
def get_notes():
    """Get all notes."""
    notes = storage.get_all()
    return jsonify([note.to_dict() for note in notes])


@app.route('/api/notes', methods=['POST'])
def create_note():
    """Create a new note."""
    data = request.get_json() or {}
    title = data.get('title', '')
    content = data.get('content', '')
    
    note = storage.create(title=title, content=content)
    return jsonify(note.to_dict()), 201


@app.route('/api/notes/<note_id>', methods=['GET'])
def get_note(note_id: str):
    """Get a specific note."""
    note = storage.get_by_id(note_id)
    if not note:
        return jsonify({'error': 'Note not found'}), 404
    return jsonify(note.to_dict())


@app.route('/api/notes/<note_id>', methods=['PATCH'])
def update_note(note_id: str):
    """Update a note."""
    data = request.get_json() or {}
    title = data.get('title')
    content = data.get('content')
    
    note = storage.update(note_id, title=title, content=content)
    if not note:
        return jsonify({'error': 'Note not found'}), 404
    
    return jsonify(note.to_dict())


@app.route('/api/notes/<note_id>', methods=['DELETE'])
def delete_note(note_id: str):
    """Delete a note."""
    if storage.delete(note_id):
        return '', 204
    return jsonify({'error': 'Note not found'}), 404


if __name__ == '__main__':
    # Create a sample note for demo purposes
    storage.create(
        title="Welcome to Voice Notes",
        content="This is a voice-activated note-taking application. Click the microphone button to start recording, or simply type your notes manually."
    )
    
    app.run(host='0.0.0.0', port=5000, debug=True)
