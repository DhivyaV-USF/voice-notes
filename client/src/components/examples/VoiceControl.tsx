import { useState } from "react";
import VoiceControl from "../VoiceControl";

export default function VoiceControlExample() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);

  const handleToggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      const interval = setInterval(() => {
        setAudioLevel(Math.random() * 100);
      }, 200);
      setTimeout(() => clearInterval(interval), 5000);
    }
  };

  return (
    <VoiceControl
      isRecording={isRecording}
      onToggleRecording={handleToggleRecording}
      audioLevel={audioLevel}
    />
  );
}
