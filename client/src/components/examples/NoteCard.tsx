import NoteCard from "../NoteCard";

export default function NoteCardExample() {
  return (
    <div className="w-80">
      <NoteCard
        id="example-1"
        title="Meeting Notes"
        content="Discussed the Q4 roadmap and new feature priorities. Team agreed to focus on user experience improvements."
        updatedAt={new Date(Date.now() - 3600000)}
        isActive={false}
        onClick={() => console.log("Note clicked")}
        onDelete={() => console.log("Delete clicked")}
      />
      <NoteCard
        id="example-2"
        title="Project Ideas"
        content="Voice-activated note taking app with real-time transcription and smart organization features."
        updatedAt={new Date(Date.now() - 7200000)}
        isActive={true}
        onClick={() => console.log("Note clicked")}
        onDelete={() => console.log("Delete clicked")}
      />
    </div>
  );
}
