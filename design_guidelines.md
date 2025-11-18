# Voice-Activated Note Taking App - Design Guidelines

## Design Approach
**Selected Approach**: Reference-based design inspired by Notion's clean interface, Linear's typography precision, and Apple Notes' minimalist functionality. This is a productivity application where clarity and efficiency drive the visual language.

**Core Principle**: Unobtrusive interface that prioritizes the user's content and voice input. The design should feel invisible until needed.

---

## Layout System

**Spacing Scale**: Use Tailwind units of 2, 4, 6, and 8 for consistent rhythm (e.g., p-4, gap-6, mb-8)

**Application Structure**:
- **Sidebar (Left)**: Fixed width 320px (w-80), full height, contains notes list
- **Main Content (Right)**: Flexible width, contains active note editor
- **Voice Control Bar**: Fixed bottom position, full width, elevated above content

**Responsive Behavior**:
- Desktop (lg+): Side-by-side layout
- Mobile: Single column, collapsible sidebar with hamburger menu

---

## Typography

**Font Family**: 
- Primary: Inter (Google Fonts) for UI elements
- Content: Georgia or system serif for note text (better readability)

**Type Scale**:
- Note Title: text-2xl, font-semibold
- Note Preview: text-sm, font-normal, line-clamp-2
- Body Text: text-base, leading-relaxed
- Timestamps: text-xs, opacity-60
- UI Labels: text-sm, font-medium

---

## Component Library

### Voice Control Interface
**Microphone Button**:
- Large circular button (w-16 h-16), centered in bottom bar
- Pulsing animation when recording (scale and opacity)
- Icon: Use Heroicons microphone icon
- States: idle, recording, processing

**Recording Indicator**:
- Waveform visualization next to microphone button
- Real-time audio level bars (3-5 vertical bars)
- Red dot indicator when active

### Notes List (Sidebar)
**Individual Note Card**:
- Padding: p-4
- Spacing: gap-3 between cards
- Border: border-b subtle divider
- Hover state: subtle background shift

**Note Card Content**:
- Title (bold, truncated at 1 line)
- Preview text (2 lines max with ellipsis)
- Timestamp (bottom right, small text)
- Delete icon button (appears on hover, top right)

### Note Editor (Main Area)
**Editor Layout**:
- Maximum width: max-w-3xl, centered
- Padding: p-8
- Input field: borderless, full width
- Title input: Large text, bold, auto-focus
- Body textarea: Flexible height, auto-expand

**Toolbar**:
- Minimal floating toolbar above editor
- Save status indicator: "Saved" / "Saving..." (auto-save)
- Word count display
- Created/modified timestamps

### Empty States
**No Notes Selected**:
- Centered content in main area
- Large microphone icon
- "Start speaking to create your first note" message
- Subtle call-to-action text

**No Notes Yet**:
- Empty sidebar state
- "No notes yet" message
- Hint: "Press the microphone to start recording"

---

## Navigation & Controls

**Top Bar** (above sidebar):
- App title: "Voice Notes" (text-lg, font-bold)
- New note button: "+ New Note" (small, secondary style)
- Search input: Small search field (magnifying glass icon)

**Keyboard Shortcuts Hint**:
- Small footer text in sidebar
- "Press Space to record" guidance

---

## Interaction Patterns

**Voice Recording Flow**:
1. Click/tap microphone → immediate visual feedback
2. Pulsing animation during recording
3. Real-time transcription appears in editor
4. Auto-save on pause/stop

**Note Management**:
- Click note card → loads in editor
- Inline editing (no separate edit mode)
- Swipe to delete on mobile
- Auto-save every 2 seconds while typing

---

## Icons
**Library**: Heroicons (CDN)
- Microphone (solid & outline variants)
- Trash (delete)
- Plus (new note)
- MagnifyingGlass (search)
- Bars3 (mobile menu)

---

## Accessibility
- Focus indicators on all interactive elements
- ARIA labels for voice controls: "Start recording", "Stop recording"
- Keyboard navigation through notes list
- Screen reader announcements for recording state
- Minimum touch target: 44x44px for mobile buttons

---

## Performance Considerations
- Lazy load notes list (virtual scrolling for 100+ notes)
- Debounce auto-save to reduce writes
- Optimize Web Speech API initialization
- Progressive enhancement: fallback to text input if voice not supported

---

## Visual Hierarchy
1. **Primary**: Voice control (bottom bar, largest interactive element)
2. **Secondary**: Active note editor (main focus area)
3. **Tertiary**: Notes list (supporting content, scannable)
4. **Quaternary**: Metadata (timestamps, counts, status)

The design emphasizes immediate voice input with minimal cognitive load. Every element serves the core workflow: speak → transcribe → save → organize.