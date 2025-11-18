import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import NoteEditor from "@/components/NoteEditor";
import VoiceControl from "@/components/VoiceControl";
import EmptyState from "@/components/EmptyState";
import ThemeToggle from "@/components/ThemeToggle";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Note, InsertNote } from "@shared/schema";

export default function Home() {
  const [activeNoteId, setActiveNoteId] = useState<string | undefined>();
  const [searchQuery, setSearchQuery] = useState("");
  const saveTimeoutRef = useRef<NodeJS.Timeout>();
  const pendingSavesRef = useRef<Map<string, { title: string; content: string }>>(new Map());
  const { toast } = useToast();

  const { data: notes = [], isLoading } = useQuery<Note[]>({
    queryKey: ["/api/notes"],
  });

  const activeNote = notes.find((n) => n.id === activeNoteId);

  const createNoteMutation = useMutation({
    mutationFn: async (data: InsertNote) => {
      const res = await apiRequest("POST", "/api/notes", data);
      return res.json();
    },
    onSuccess: (newNote: Note) => {
      queryClient.invalidateQueries({ queryKey: ["/api/notes"] });
      setActiveNoteId(newNote.id);
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to create note",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const updateNoteMutation = useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<InsertNote>;
    }) => {
      const res = await apiRequest("PATCH", `/api/notes/${id}`, data);
      return res.json();
    },
    onSuccess: (updatedNote: Note) => {
      queryClient.setQueryData<Note[]>(["/api/notes"], (old = []) =>
        old.map((note) => (note.id === updatedNote.id ? updatedNote : note))
      );
    },
    onSettled: () => {
      const pendingNoteIds = Array.from(pendingSavesRef.current.keys());
      if (pendingNoteIds.length > 0) {
        const noteId = pendingNoteIds[0];
        const payload = pendingSavesRef.current.get(noteId);
        if (payload) {
          pendingSavesRef.current.delete(noteId);
          updateNoteMutation.mutate({
            id: noteId,
            data: payload,
          });
        }
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to save note",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteNoteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/notes/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notes"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to delete note",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleTranscript = async (transcript: string) => {
    if (!activeNoteId) {
      createNoteMutation.mutate({
        title: transcript.slice(0, 50) || "New Voice Note",
        content: transcript,
      });
    } else {
      const res = await fetch(`/api/notes/${activeNoteId}`);
      if (res.ok) {
        const currentNote: Note = await res.json();
        updateNoteMutation.mutate({
          id: activeNoteId,
          data: {
            content: currentNote.content + " " + transcript,
          },
        });
      } else {
        toast({
          title: "Failed to fetch note",
          description: "Could not append voice transcript",
          variant: "destructive",
        });
      }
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
    createNoteMutation.mutate({
      title: "",
      content: "",
    });
  };

  const handleNoteDelete = (noteId: string) => {
    deleteNoteMutation.mutate(noteId);
    if (activeNoteId === noteId) {
      setActiveNoteId(undefined);
    }
  };

  const handleNoteSave = (title: string, content: string) => {
    if (!activeNoteId) return;

    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    const noteIdToSave = activeNoteId;
    saveTimeoutRef.current = setTimeout(() => {
      if (updateNoteMutation.isPending) {
        pendingSavesRef.current.set(noteIdToSave, { title, content });
      } else {
        updateNoteMutation.mutate({
          id: noteIdToSave,
          data: { title, content },
        });
      }
    }, 1000);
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

  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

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
                isSaving={updateNoteMutation.isPending}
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
