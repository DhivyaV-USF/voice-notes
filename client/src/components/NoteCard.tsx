import { formatDistanceToNow } from "date-fns";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NoteCardProps {
  id: string;
  title: string;
  content: string;
  updatedAt: Date;
  isActive?: boolean;
  onClick: () => void;
  onDelete: () => void;
}

export default function NoteCard({
  id,
  title,
  content,
  updatedAt,
  isActive = false,
  onClick,
  onDelete,
}: NoteCardProps) {
  const preview = content.replace(/\n/g, " ").slice(0, 100);

  return (
    <div
      className={cn(
        "group relative p-4 border-b border-sidebar-border cursor-pointer transition-colors hover-elevate",
        isActive && "bg-sidebar-accent"
      )}
      onClick={onClick}
      data-testid={`card-note-${id}`}
    >
      <div className="pr-8">
        <h3 className="font-semibold text-sm mb-1 truncate text-sidebar-foreground" data-testid={`text-note-title-${id}`}>
          {title || "Untitled Note"}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-2" data-testid={`text-note-preview-${id}`}>
          {preview || "No content"}
        </p>
        <span className="text-xs text-muted-foreground" data-testid={`text-note-time-${id}`}>
          {formatDistanceToNow(updatedAt, { addSuffix: true })}
        </span>
      </div>

      <Button
        size="icon"
        variant="ghost"
        className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        data-testid={`button-delete-${id}`}
        aria-label="Delete note"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}
