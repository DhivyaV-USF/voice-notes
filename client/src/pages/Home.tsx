import { useState, useEffect } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import NoteEditor from "@/components/NoteEditor";
import VoiceControl from "@/components/VoiceControl";
import EmptyState from "@/components/EmptyState";
import ThemeToggle from "@/components/ThemeToggle";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import type { Note } from "@shared/schema";

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNoteId, setActiveNoteId] = useState<string | undefined>();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const activeNote = notes.find((n) => n.id === activeNoteId);

  const handleTranscript = (transcript: string) => {
    if (!activeNoteId) {
      const newNote: Note = {
        id: crypto.randomUUID(),
        title: transcript.slice(0, 50) || "New Voice Note",
        content: transcript,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      setNotes((prev) => [newNote, ...prev]);
      setActiveNoteId(newNote.id);
    } else {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === activeNoteId
            ? {
                ...note,
                content: note.content + " " + transcript,
                updatedAt: new Date(),
              }
            : note
        )
      );
    }
  };

  const {
    isRecording,
    audioLevel,
    toggleRecording,
    isSupported,
  } = useSpeechRecognition({
    onTranscript: handleTranscript,
  });

  const handleNewNote = () => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      title: "",
      content: "",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setNotes((prev) => [newNote, ...prev]);
    setActiveNoteId(newNote.id);
  };

  const handleNoteDelete = (noteId: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== noteId));
    if (activeNoteId === noteId) {
      setActiveNoteId(undefined);
    }
  };

  const handleNoteSave = (title: string, content: string) => {
    if (!activeNoteId) return;

    setIsSaving(true);
    setNotes((prev) =>
      prev.map((note) =>
        note.id === activeNoteId
          ? {
              ...note,
              title: title || "Untitled Note",
              content,
              updatedAt: new Date(),
            }
          : note
      )
    );

    setTimeout(() => setIsSaving(false), 300);
  };

  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  useEffect(() => {
    if (!isSupported) {
      console.warn("Speech recognition is not supported in this browser");
    }
  }, [isSupported]);

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar
          notes={notes}
          activeNoteId={activeNoteId}
          onNoteClick={setActiveNoteId}
          onNoteDelete={handleNoteDelete}
          onNewNote={handleNewNote}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <div className="flex flex-col flex-1">
          <header className="flex items-center justify-between p-2 border-b border-border bg-background">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <ThemeToggle />
          </header>

          <main className="flex-1 overflow-hidden pb-24 bg-background">
            {!activeNote ? (
              <EmptyState variant={notes.length === 0 ? "no-notes" : "no-selection"} />
            ) : (
              <NoteEditor
                noteId={activeNote.id}
                initialTitle={activeNote.title}
                initialContent={activeNote.content}
                createdAt={new Date(activeNote.createdAt)}
                updatedAt={new Date(activeNote.updatedAt)}
                onSave={handleNoteSave}
                isSaving={isSaving}
              />
            )}
          </main>

          <VoiceControl
            isRecording={isRecording}
            onToggleRecording={toggleRecording}
            audioLevel={audioLevel}
          />
        </div>
      </div>
    </SidebarProvider>
  );
}
