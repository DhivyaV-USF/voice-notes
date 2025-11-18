import { Mic } from "lucide-react";

interface EmptyStateProps {
  variant?: "no-notes" | "no-selection";
}

export default function EmptyState({ variant = "no-selection" }: EmptyStateProps) {
  if (variant === "no-notes") {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <Mic className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">No notes yet</h3>
        <p className="text-sm text-muted-foreground max-w-sm">
          Press the microphone button to start recording your first note
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <Mic className="w-20 h-20 text-muted-foreground mb-6" />
      <h2 className="text-2xl font-semibold mb-3">Start speaking to create a note</h2>
      <p className="text-muted-foreground max-w-md">
        Click the microphone button below or select a note from the sidebar to get started
      </p>
    </div>
  );
}
