import { useState } from "react";
import NoteEditor from "../NoteEditor";

export default function NoteEditorExample() {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = (title: string, content: string) => {
    setIsSaving(true);
    console.log("Saving note:", { title, content });
    setTimeout(() => setIsSaving(false), 500);
  };

  return (
    <NoteEditor
      noteId="example-1"
      initialTitle="My First Voice Note"
      initialContent="This is an example note created with voice input. You can edit this text or use the microphone button to add more content using your voice."
      createdAt={new Date(Date.now() - 3600000)}
      updatedAt={new Date()}
      onSave={handleSave}
      isSaving={isSaving}
    />
  );
}
