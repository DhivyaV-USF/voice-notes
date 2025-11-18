import { Plus, Search } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import NoteCard from "./NoteCard";
import type { Note } from "@shared/schema";

interface AppSidebarProps {
  notes: Note[];
  activeNoteId?: string;
  onNoteClick: (noteId: string) => void;
  onNoteDelete: (noteId: string) => void;
  onNewNote: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function AppSidebar({
  notes,
  activeNoteId,
  onNoteClick,
  onNoteDelete,
  onNewNote,
  searchQuery,
  onSearchChange,
}: AppSidebarProps) {
  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-bold text-sidebar-foreground">Voice Notes</h1>
          <Button
            size="sm"
            variant="ghost"
            onClick={onNewNote}
            data-testid="button-new-note"
            className="gap-1"
          >
            <Plus className="w-4 h-4" />
            New
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 h-9 bg-sidebar-accent border-sidebar-border"
            data-testid="input-search"
          />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent className="p-0">
            {filteredNotes.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-sm text-muted-foreground">
                  {searchQuery ? "No notes found" : "No notes yet"}
                </p>
              </div>
            ) : (
              filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  id={note.id}
                  title={note.title}
                  content={note.content}
                  updatedAt={new Date(note.updatedAt)}
                  isActive={note.id === activeNoteId}
                  onClick={() => onNoteClick(note.id)}
                  onDelete={() => onNoteDelete(note.id)}
                />
              ))
            )}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
