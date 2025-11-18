import { useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "../AppSidebar";
import type { Note } from "@shared/schema";

export default function AppSidebarExample() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeNoteId, setActiveNoteId] = useState("1");

  const mockNotes: Note[] = [
    {
      id: "1",
      title: "Meeting Notes - Q4 Planning",
      content: "Discussed roadmap and priorities for Q4. Focus on user experience improvements and performance optimization.",
      createdAt: new Date(Date.now() - 86400000),
      updatedAt: new Date(Date.now() - 3600000),
    },
    {
      id: "2",
      title: "Project Ideas",
      content: "Voice-activated note taking app with real-time transcription. Could add features like automatic categorization and smart search.",
      createdAt: new Date(Date.now() - 172800000),
      updatedAt: new Date(Date.now() - 7200000),
    },
    {
      id: "3",
      title: "Shopping List",
      content: "Milk, eggs, bread, coffee, fruits, vegetables",
      createdAt: new Date(Date.now() - 259200000),
      updatedAt: new Date(Date.now() - 10800000),
    },
  ];

  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar
          notes={mockNotes}
          activeNoteId={activeNoteId}
          onNoteClick={(id) => {
            console.log("Note clicked:", id);
            setActiveNoteId(id);
          }}
          onNoteDelete={(id) => console.log("Delete note:", id)}
          onNewNote={() => console.log("New note clicked")}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      </div>
    </SidebarProvider>
  );
}
