/**
 * Voice Notes - Client-side JavaScript
 * Handles UI interactions, voice recognition, and API communication
 */

class VoiceNotesApp {
    constructor() {
        this.notes = [];
        this.activeNote = null;
        this.saveTimeout = null;
        this.recognition = null;
        this.isRecording = false;
        
        this.initElements();
        this.initVoiceRecognition();
        this.initEventListeners();
        this.loadNotes();
        this.loadTheme();
    }
    
    initElements() {
        this.notesList = document.getElementById('notesList');
        this.emptyState = document.getElementById('emptyState');
        this.noteEditor = document.getElementById('noteEditor');
        this.noteTitle = document.getElementById('noteTitle');
        this.noteContent = document.getElementById('noteContent');
        this.saveStatus = document.getElementById('saveStatus');
        this.newNoteBtn = document.getElementById('newNoteBtn');
        this.deleteNoteBtn = document.getElementById('deleteNoteBtn');
        this.searchInput = document.getElementById('searchInput');
        this.micButton = document.getElementById('micButton');
        this.voiceStatus = document.getElementById('voiceStatus');
        this.voiceIndicator = document.getElementById('voiceIndicator');
        this.themeToggle = document.getElementById('themeToggle');
        this.toast = document.getElementById('toast');
    }
    
    initVoiceRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (!SpeechRecognition) {
            console.warn('Speech recognition not supported');
            this.voiceStatus.textContent = 'Voice not available';
            this.micButton.disabled = true;
            this.micButton.style.opacity = '0.5';
            return;
        }
        
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        
        this.recognition.onstart = () => {
            this.isRecording = true;
            this.micButton.classList.add('recording');
            this.voiceIndicator.classList.add('active');
            this.voiceStatus.textContent = 'Listening...';
        };
        
        this.recognition.onend = () => {
            this.isRecording = false;
            this.micButton.classList.remove('recording');
            this.voiceIndicator.classList.remove('active');
            this.voiceStatus.textContent = 'Click to speak';
        };
        
        this.recognition.onresult = (event) => {
            let finalTranscript = '';
            
            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += transcript + ' ';
                }
            }
            
            if (finalTranscript && this.activeNote) {
                this.noteContent.value += finalTranscript;
                this.handleNoteChange();
            }
        };
        
        this.recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            this.showToast('Voice recognition error: ' + event.error);
        };
    }
    
    initEventListeners() {
        this.newNoteBtn.addEventListener('click', () => this.createNewNote());
        this.deleteNoteBtn.addEventListener('click', () => this.deleteCurrentNote());
        this.noteTitle.addEventListener('input', () => this.handleNoteChange());
        this.noteContent.addEventListener('input', () => this.handleNoteChange());
        this.searchInput.addEventListener('input', () => this.filterNotes());
        this.micButton.addEventListener('click', () => this.toggleVoiceRecording());
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
    }
    
    async loadNotes() {
        try {
            const response = await fetch('/api/notes');
            this.notes = await response.json();
            this.renderNotes();
            
            if (this.notes.length > 0 && !this.activeNote) {
                this.selectNote(this.notes[0].id);
            }
        } catch (error) {
            console.error('Failed to load notes:', error);
            this.showToast('Failed to load notes');
        }
    }
    
    renderNotes() {
        const query = this.searchInput.value.toLowerCase();
        const filteredNotes = this.notes.filter(note => 
            note.title.toLowerCase().includes(query) ||
            note.content.toLowerCase().includes(query)
        );
        
        if (filteredNotes.length === 0) {
            this.notesList.innerHTML = '<div style="padding: 1rem; text-align: center; color: hsl(var(--muted-foreground)); font-size: 0.875rem;">No notes found</div>';
            return;
        }
        
        this.notesList.innerHTML = filteredNotes.map(note => `
            <div class="note-card ${this.activeNote?.id === note.id ? 'active' : ''}" 
                 data-id="${note.id}"
                 data-testid="card-note-${note.id}">
                <div class="note-card-title">${this.escapeHtml(note.title || 'Untitled Note')}</div>
                <div class="note-card-preview">${this.escapeHtml(note.content.substring(0, 60))}${note.content.length > 60 ? '...' : ''}</div>
                <button class="note-card-delete" data-id="${note.id}" data-testid="button-delete-${note.id}" title="Delete note">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            </div>
        `).join('');
        
        this.notesList.querySelectorAll('.note-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.note-card-delete')) {
                    this.selectNote(card.dataset.id);
                }
            });
        });
        
        this.notesList.querySelectorAll('.note-card-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteNote(btn.dataset.id);
            });
        });
    }
    
    selectNote(noteId) {
        this.activeNote = this.notes.find(n => n.id === noteId);
        if (!this.activeNote) return;
        
        this.emptyState.style.display = 'none';
        this.noteEditor.style.display = 'flex';
        
        this.noteTitle.value = this.activeNote.title;
        this.noteContent.value = this.activeNote.content;
        
        this.renderNotes();
    }
    
    async createNewNote() {
        try {
            const response = await fetch('/api/notes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: '', content: '' })
            });
            
            const newNote = await response.json();
            this.notes.unshift(newNote);
            this.selectNote(newNote.id);
            this.renderNotes();
            this.noteTitle.focus();
        } catch (error) {
            console.error('Failed to create note:', error);
            this.showToast('Failed to create note');
        }
    }
    
    handleNoteChange() {
        if (!this.activeNote) return;
        
        this.saveStatus.textContent = 'Saving...';
        this.saveStatus.dataset.testid = 'status-saving';
        
        clearTimeout(this.saveTimeout);
        this.saveTimeout = setTimeout(() => {
            this.saveNote();
        }, 1000);
    }
    
    async saveNote() {
        if (!this.activeNote) return;
        
        const title = this.noteTitle.value || 'Untitled Note';
        const content = this.noteContent.value;
        
        try {
            const response = await fetch(`/api/notes/${this.activeNote.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, content })
            });
            
            const updatedNote = await response.json();
            
            const index = this.notes.findIndex(n => n.id === this.activeNote.id);
            if (index !== -1) {
                this.notes[index] = updatedNote;
                this.activeNote = updatedNote;
            }
            
            this.saveStatus.textContent = 'Saved';
            this.saveStatus.dataset.testid = 'status-saved';
            this.renderNotes();
        } catch (error) {
            console.error('Failed to save note:', error);
            this.saveStatus.textContent = 'Failed to save';
            this.showToast('Failed to save note');
        }
    }
    
    async deleteNote(noteId) {
        if (!confirm('Are you sure you want to delete this note?')) return;
        
        try {
            await fetch(`/api/notes/${noteId}`, { method: 'DELETE' });
            
            this.notes = this.notes.filter(n => n.id !== noteId);
            
            if (this.activeNote?.id === noteId) {
                this.activeNote = null;
                this.emptyState.style.display = 'flex';
                this.noteEditor.style.display = 'none';
                
                if (this.notes.length > 0) {
                    this.selectNote(this.notes[0].id);
                }
            }
            
            this.renderNotes();
        } catch (error) {
            console.error('Failed to delete note:', error);
            this.showToast('Failed to delete note');
        }
    }
    
    async deleteCurrentNote() {
        if (this.activeNote) {
            await this.deleteNote(this.activeNote.id);
        }
    }
    
    filterNotes() {
        this.renderNotes();
    }
    
    toggleVoiceRecording() {
        if (!this.recognition) return;
        
        if (!this.activeNote) {
            this.showToast('Please select or create a note first');
            return;
        }
        
        if (this.isRecording) {
            this.recognition.stop();
        } else {
            this.recognition.start();
        }
    }
    
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    }
    
    loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }
    
    showToast(message) {
        this.toast.textContent = message;
        this.toast.classList.add('show');
        
        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 3000);
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new VoiceNotesApp();
});
