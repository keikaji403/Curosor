# Minimal Hub

A simple Next.js app for managing markdown docs and interactive code prototypes. Built for solo makers who want a unified workspace for ideation and rapid prototyping.

## Features

- **Docs**: Write and manage markdown documents with live preview
- **Prototypes**: Create interactive React components that become shareable routes
- **Local Storage**: All data is stored locally in your browser
- **Auto-save**: Changes are automatically saved as you type
- **Search**: Quickly find docs and prototypes by title or content
- **Dark Mode**: Automatically adapts to your system preferences

## 🚀 Quick Start (For Beginners)

**New to coding?** Check out **[BEGINNER_GUIDE.md](./BEGINNER_GUIDE.md)** for step-by-step instructions with explanations!

## Setup Instructions

### Prerequisites

Make sure you have Node.js installed (version 18 or higher). You can check by running:

```bash
node --version
npm --version
```

If you don't have Node.js installed, download it from [nodejs.org](https://nodejs.org/).

### Installation Steps

1. **Navigate to the project folder:**

```bash
cd /Users/01053929/Curosor
```

2. **Install dependencies:**

```bash
npm install
```

3. **Run the development server:**

```bash
npm run dev
```

4. **Open your browser:**

Navigate to [http://localhost:3000](http://localhost:3000)

You should see the Minimal Hub app with two tabs: "Docs" and "Prototypes".

## Usage

### Creating a Doc

1. Click on the "Docs" tab
2. Click "+ New Doc" in the sidebar
3. Start writing markdown
4. Click "Preview" to see the rendered markdown, or "Edit" to go back to editing
5. Rename your doc by clicking on the title

### Creating a Prototype

1. Click on the "Prototypes" tab
2. Click "+ New Prototype" in the sidebar
3. Write HTML, CSS, and JavaScript in the respective text areas
4. Click "Run" to see your prototype in action
5. Changes auto-save as you type

### Searching

Use the search box in the sidebar to find docs or prototypes by title or content.

### Data Storage

All your docs and prototypes are stored locally in your browser's localStorage. They persist between sessions and are private to your browser.

## Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page with navigation
│   └── globals.css         # Global styles
├── components/
│   ├── Navigation.tsx      # Top navigation bar
│   ├── DocsView.tsx        # Docs management view
│   └── PrototypesView.tsx  # Prototypes management view
├── lib/
│   └── storage.ts          # Local storage utilities
└── package.json            # Dependencies and scripts
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **react-markdown** - Markdown rendering
- **LocalStorage** - Data persistence

## Future Enhancements

- Keyboard shortcuts for navigation
- Export/import functionality
- Folder organization
- Code syntax highlighting
- Undo/redo support
