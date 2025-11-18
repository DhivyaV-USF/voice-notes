import { useState, useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { formatDistanceToNow } from "date-fns";

interface NoteEditorProps {
  noteId?: string;
  initialTitle?: string;
  initialContent?: string;
  createdAt?: Date;
  updatedAt?: Date;
  onSave?: (title: string, content: string) => void;
  isSaving?: boolean;
}

export default function NoteEditor({
  noteId,
  initialTitle = "",
  initialContent = "",
  createdAt,
  updatedAt,
  onSave,
  isSaving = false,
}: NoteEditorProps) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);

  useEffect(() => {
    setTitle(initialTitle);
    setContent(initialContent);
  }, [noteId, initialTitle, initialContent]);

  useEffect(() => {
    if (!onSave) return;
    const timeoutId = setTimeout(() => {
      if (title || content) {
        onSave(title, content);
      }
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [title, content, onSave]);

  const wordCount = content.split(/\s+/).filter(Boolean).length;

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto p-8">
          <div className="mb-6">
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Untitled Note"
              className="text-2xl font-semibold border-0 px-0 focus-visible:ring-0 placeholder:text-muted-foreground"
              data-testid="input-note-title"
            />
          </div>

          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start typing or use voice to add content..."
            className="min-h-[400px] resize-none border-0 px-0 text-base leading-relaxed focus-visible:ring-0 placeholder:text-muted-foreground font-serif"
            data-testid="input-note-content"
          />
        </div>
      </div>

      <div className="border-t border-border px-8 py-3 bg-card">
        <div className="max-w-3xl mx-auto flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <span data-testid="text-word-count">{wordCount} words</span>
            {createdAt && (
              <span data-testid="text-created-at">
                Created {formatDistanceToNow(createdAt, { addSuffix: true })}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {isSaving ? (
              <span className="text-muted-foreground" data-testid="status-saving">Saving...</span>
            ) : (
              <span className="text-muted-foreground" data-testid="status-saved">Saved</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
