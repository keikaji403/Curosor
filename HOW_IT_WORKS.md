# How Minimal Hub Works

## Overview

Minimal Hub is a Next.js app with two main features:
1. **Docs** - Markdown document editor and viewer
2. **Prototypes** - Interactive React components that become shareable routes

All data is stored locally in your browser using localStorage. No backend, no cloud, no accounts.

---

## 📝 Docs Feature

### How It Works

**Purpose:** Write and organize markdown documents for notes, PRDs, and documentation.

**Technical Implementation:**
- Uses `react-markdown` library to render markdown syntax
- Stores documents in browser `localStorage` as JSON
- Each doc has: `id`, `title`, `content`, `createdAt`, `updatedAt`
- Auto-saves changes every 1 second as you type

**User Flow:**
1. Click "+ New Doc" → Creates a new document with default content
2. Write markdown → Type in the editor (supports headings, lists, code blocks, links, etc.)
3. Preview → Click "Preview" button to see rendered markdown
4. Edit → Click "Edit" to go back to editing mode
5. Search → Use search box to find docs by title or content
6. Rename → Click on title to rename
7. Delete → Click delete button to remove

**Storage:**
- All docs stored in `localStorage` under key `minimal-hub-docs`
- Data persists between browser sessions
- Private to your browser (no sync, no sharing)

---

## ⚡ Prototypes Feature

### How It Works

**Purpose:** Create interactive React components that become shareable Next.js routes.

**Technical Implementation:**
- Uses `@babel/standalone` to compile JSX to JavaScript at runtime
- Stores prototype code in browser `localStorage` as JSON
- Each prototype has: `id`, `title`, `componentCode`, `createdAt`, `updatedAt`
- Creates dynamic Next.js routes at `/prototypes/[id]`
- Components are compiled and rendered client-side using React

**User Flow:**
1. Click "+ New Prototype" → Creates a new prototype with example code
2. Write React component → Write JSX code with Tailwind CSS classes
3. Export component → Must export as `export default function Component() {...}`
4. Use React hooks → Use `React.useState`, `React.useEffect`, etc. (React is global)
5. View Route → Click "View Route" to see prototype at `/prototypes/[id]`
6. Share URL → Copy the route URL and share with colleagues
7. Auto-save → Changes save automatically every 1 second

**How Routes Work:**
- Each prototype gets a unique ID (e.g., `proto-1234567890`)
- Route is created at: `/prototypes/proto-1234567890`
- When someone visits the route:
  1. Page loads and reads prototype from `localStorage`
  2. Uses Babel to transform JSX code to JavaScript
  3. Executes code in a Function constructor with React in scope
  4. Renders the component using React.createElement

**Storage:**
- All prototypes stored in `localStorage` under key `minimal-hub-prototypes`
- Data persists between browser sessions
- Routes are shareable (anyone with access to your app can view them)

**Example Component Code:**
```jsx
export default function Component() {
  const [count, setCount] = React.useState(0);
  
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Count: {count}</h1>
      <button 
        className="px-4 py-2 bg-blue-600 text-white rounded"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>
    </div>
  );
}
```

**Important Notes:**
- Use `React.useState` instead of importing `useState`
- React is available globally in the component scope
- Tailwind CSS classes work automatically
- Components are compiled client-side (not server-side)

---

## Architecture

### File Structure
```
app/
  page.tsx              # Main homepage with navigation
  layout.tsx            # Root layout
  prototypes/
    [id]/
      page.tsx          # Dynamic route for each prototype
components/
  Navigation.tsx        # Top navigation bar
  DocsView.tsx          # Docs management interface
  PrototypesView.tsx    # Prototypes list and management
  PrototypeEditor.tsx   # Code editor for prototypes
lib/
  storage.ts            # LocalStorage utilities
```

### Data Flow

**Docs:**
1. User types → `editContent` state updates
2. Auto-save timer → Calls `saveDoc()` after 1 second
3. `saveDoc()` → Updates localStorage
4. `loadDocs()` → Reads from localStorage and updates UI

**Prototypes:**
1. User writes code → `componentCode` state updates
2. Auto-save timer → Calls `savePrototype()` after 1 second
3. `savePrototype()` → Updates localStorage
4. User clicks "View Route" → Navigates to `/prototypes/[id]`
5. Route page → Reads from localStorage, compiles with Babel, renders component

---

## Key Technologies

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **react-markdown** - Markdown rendering
- **@babel/standalone** - JSX compilation
- **localStorage** - Client-side data persistence

---

## Limitations & Considerations

1. **localStorage Size Limit:** ~5-10MB per domain. For many docs/prototypes, consider IndexedDB.

2. **Client-Side Compilation:** Prototypes compile in the browser, which means:
   - Slower initial load for complex components
   - No server-side rendering
   - Security: Code execution happens client-side (sandboxed by browser)

3. **No Collaboration:** All data is local. No real-time sync or sharing between users.

4. **Route Sharing:** Prototypes are shareable only if:
   - The app is deployed/hosted
   - The recipient has access to the same localStorage (same browser/device)
   - For true sharing, you'd need to deploy the app and use a backend

5. **React Hooks:** Must use `React.useState` instead of importing hooks directly.

---

## Future Enhancements

- Export/import functionality for backups
- Folder organization for docs/prototypes
- Code syntax highlighting in editor
- Undo/redo support
- Server-side rendering for prototypes
- Backend integration for true sharing
- Mobile-responsive design
