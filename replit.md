# Voice Notes - Voice-Activated Note Taking Application

## Overview

Voice Notes is a voice-activated note-taking application that enables users to create, edit, and manage notes using voice input. The application provides a clean, minimalist interface inspired by Notion, Linear, and Apple Notes, prioritizing content and voice interaction. Users can speak to create notes, which are transcribed in real-time, or manually type and edit their notes through a traditional text editor.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing

**UI Component Library**
- shadcn/ui components built on Radix UI primitives
- Tailwind CSS for styling with a custom design system
- Design tokens defined in CSS variables for light/dark theme support
- Component architecture follows the "New York" style variant from shadcn

**State Management**
- TanStack Query (React Query) for server state management and caching
- Local React state for UI interactions and form handling
- Custom hooks for encapsulating reusable logic (e.g., `useSpeechRecognition`, `useToast`, `useIsMobile`)

**Voice Recognition**
- Web Speech API integration via custom `useSpeechRecognition` hook
- Real-time audio level visualization during recording
- Continuous recognition mode with interim results support
- Browser compatibility detection (Web Speech API not universally supported)

**Layout Structure**
- Responsive sidebar layout using shadcn/ui Sidebar component
- Mobile-first design with collapsible sidebar on smaller screens
- Fixed bottom voice control bar for consistent access to recording functionality
- Three-column responsive breakpoints: mobile (single column), tablet, and desktop (side-by-side)

### Backend Architecture

**Server Framework**
- Express.js as the HTTP server
- ESM module syntax throughout the codebase
- Custom Vite middleware integration for development HMR
- Request/response logging middleware for API debugging

**API Design**
- RESTful API endpoints for CRUD operations on notes
- Endpoints: GET/POST `/api/notes`, GET/PATCH/DELETE `/api/notes/:id`
- Zod schema validation for request payloads using `drizzle-zod`
- JSON request/response format with proper error handling

**Data Layer**
- In-memory storage implementation (`MemStorage`) for development
- Interface-based storage abstraction (`IStorage`) allowing easy swap to database
- Note model includes: id, title, content, createdAt, updatedAt timestamps
- UUID generation for note identifiers

**Database Schema (Drizzle ORM)**
- PostgreSQL as the target database (via `@neondatabase/serverless`)
- Drizzle ORM for type-safe database queries and migrations
- Schema defined in `shared/schema.ts` for shared types between client/server
- Auto-generated UUIDs and timestamp defaults at database level

### External Dependencies

**Third-Party UI Libraries**
- Radix UI: Accessible, unstyled component primitives (accordion, dialog, dropdown, etc.)
- Tailwind CSS: Utility-first CSS framework
- class-variance-authority: Type-safe variant-based component styling
- Lucide React: Icon library
- date-fns: Date formatting and manipulation

**Database & ORM**
- Neon Serverless PostgreSQL: Cloud PostgreSQL database
- Drizzle ORM: TypeScript ORM with schema-first approach
- Drizzle Kit: Migration tooling and schema management

**Development Tools**
- tsx: TypeScript execution for development server
- esbuild: Production build bundling for server code
- Vite plugins: Runtime error overlay, development banner (Replit-specific)

**Voice/Audio APIs**
- Web Speech API (browser native): Speech recognition
- Web Audio API (browser native): Audio level visualization and analysis

**Type Safety & Validation**
- Zod: Runtime schema validation
- TypeScript: Static type checking across client and server
- Drizzle Zod: Auto-generated Zod schemas from Drizzle table definitions

**Key Design Decisions**

1. **Separation of Concerns**: Shared schema definitions in `/shared` directory enable type safety across client-server boundary
2. **Auto-Save System**: 1-second debounce with per-note save queue prevents data loss during rapid note switching
3. **Progressive Enhancement**: Application works without voice input; voice is an enhancement
4. **Mobile Responsiveness**: Single-column layout on mobile with sheet-based sidebar
5. **Theme Support**: CSS custom properties enable light/dark mode switching with localStorage persistence
6. **Error Handling**: Graceful degradation when Speech API unavailable with clear user feedback via toast notifications

## Recent Updates (November 18, 2025)

**Backend API Migration**
- Migrated from local React state to full REST API with persistent storage
- All notes now persist across page refreshes using in-memory storage
- Implemented robust auto-save with per-note queue to handle concurrent edits
- Voice transcripts properly fetched before appending to prevent data overwrite
- Comprehensive error handling with user-friendly toast notifications

**Testing & Quality**
- End-to-end testing verified all CRUD operations work correctly
- Search functionality tested and working
- Theme toggle tested and working
- Data persistence confirmed across page refreshes