import { Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface VoiceControlProps {
  isRecording: boolean;
  onToggleRecording: () => void;
  audioLevel?: number;
}

export default function VoiceControl({
  isRecording,
  onToggleRecording,
  audioLevel = 0,
}: VoiceControlProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-card-border p-4 z-50">
      <div className="max-w-3xl mx-auto flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          {isRecording && (
            <>
              <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" data-testid="indicator-recording" />
              <span className="text-sm text-muted-foreground">Recording...</span>
            </>
          )}
        </div>

        <Button
          size="icon"
          variant={isRecording ? "destructive" : "default"}
          className={cn(
            "w-16 h-16 rounded-full transition-all",
            isRecording && "animate-pulse"
          )}
          onClick={onToggleRecording}
          data-testid="button-toggle-recording"
          aria-label={isRecording ? "Stop recording" : "Start recording"}
        >
          {isRecording ? (
            <MicOff className="w-7 h-7" />
          ) : (
            <Mic className="w-7 h-7" />
          )}
        </Button>

        {isRecording && (
          <div className="flex items-center gap-1" data-testid="audio-level-indicator">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={cn(
                  "w-1 rounded-full bg-primary transition-all",
                  audioLevel > i * 20 ? "h-8" : "h-4"
                )}
                style={{
                  transitionDuration: "150ms",
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
