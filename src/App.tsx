import { useState, useCallback, useEffect } from 'react';
import Editor from './components/Editor';
import Preview from './components/Preview';
import NoteList from './components/NoteList';
import type { Note } from './lib/types';
import { loadNotes, saveNotes, createNote } from './lib/storage';

function extractTitle(content: string): string {
  const match = content.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : content.slice(0, 40).trim() || 'Untitled';
}

export default function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = loadNotes();
    if (saved.length > 0) return saved;
    const initial = createNote();
    initial.title = 'Welcome';
    initial.content =
      '# Welcome to Markdown Notes\n\nThis is a **markdown** note-taking app with *live preview*.\n\n## Features\n\n* Write markdown on the left\n* See the rendered preview on the right\n* Create, switch, and delete notes from the sidebar\n* All notes are saved to your browser\'s localStorage\n\n## Markdown Examples\n\n### Code blocks\n\n```javascript\nconst greeting = "Hello, world!";\nconsole.log(greeting);\n```\n\n### Blockquotes\n\n> The best way to predict the future is to invent it.\n\n### Tables\n\n| Feature | Status |\n|---------|--------|\n| Editor  | Done   |\n| Preview | Done   |\n| Storage | Done   |\n\nHappy writing!';
    return [initial];
  });
  const [activeId, setActiveId] = useState<string | null>(
    () => notes[0]?.id ?? null
  );

  const activeNote = notes.find((n) => n.id === activeId) ?? null;

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const handleContentChange = useCallback(
    (content: string) => {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === activeId
            ? {
                ...note,
                content,
                title: extractTitle(content),
                updatedAt: Date.now(),
              }
            : note
        )
      );
    },
    [activeId]
  );

  const handleCreate = useCallback(() => {
    const note = createNote();
    setNotes((prev) => [...prev, note]);
    setActiveId(note.id);
  }, []);

  const handleDelete = useCallback(
    (id: string) => {
      setNotes((prev) => {
        const next = prev.filter((n) => n.id !== id);
        if (id === activeId) {
          setActiveId(next[0]?.id ?? null);
        }
        return next;
      });
    },
    [activeId]
  );

  return (
    <div className="h-screen flex bg-dark-bg text-dark-text">
      {/* Sidebar */}
      <div className="w-64 flex-shrink-0 border-r border-dark-border">
        <NoteList
          notes={notes}
          activeId={activeId}
          onSelect={setActiveId}
          onCreate={handleCreate}
          onDelete={handleDelete}
        />
      </div>

      {/* Main content: split pane */}
      {activeNote ? (
        <div className="flex-1 flex min-w-0">
          {/* Editor pane */}
          <div className="flex-1 min-w-0 border-r border-dark-border">
            <div className="h-8 flex items-center px-4 border-b border-dark-border">
              <span className="text-xs text-dark-text-muted uppercase tracking-wider">
                Markdown
              </span>
            </div>
            <div className="h-[calc(100%-2rem)]">
              <Editor
                key={activeNote.id}
                content={activeNote.content}
                onChange={handleContentChange}
              />
            </div>
          </div>

          {/* Preview pane */}
          <div className="flex-1 min-w-0">
            <div className="h-8 flex items-center px-4 border-b border-dark-border">
              <span className="text-xs text-dark-text-muted uppercase tracking-wider">
                Preview
              </span>
            </div>
            <div className="h-[calc(100%-2rem)]">
              <Preview content={activeNote.content} />
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-dark-text-muted text-lg">No note selected</p>
            <button
              onClick={handleCreate}
              className="mt-4 px-4 py-2 bg-dark-accent text-dark-bg rounded-md hover:bg-dark-accent-hover transition-colors cursor-pointer"
            >
              Create a note
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
