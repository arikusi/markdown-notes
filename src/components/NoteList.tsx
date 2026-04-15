import type { Note } from '../lib/types';

interface NoteListProps {
  notes: Note[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onCreate: () => void;
  onDelete: (id: string) => void;
}

export default function NoteList({
  notes,
  activeId,
  onSelect,
  onCreate,
  onDelete,
}: NoteListProps) {
  const sorted = [...notes].sort((a, b) => b.updatedAt - a.updatedAt);

  return (
    <div className="h-full flex flex-col bg-dark-surface">
      <div className="flex items-center justify-between p-4 border-b border-dark-border">
        <h2 className="text-sm font-semibold text-dark-text-muted uppercase tracking-wider">
          Notes
        </h2>
        <button
          onClick={onCreate}
          className="px-3 py-1 text-sm bg-dark-accent text-dark-bg rounded-md hover:bg-dark-accent-hover transition-colors cursor-pointer"
        >
          + New
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {sorted.length === 0 && (
          <p className="p-4 text-sm text-dark-text-muted">
            No notes yet. Create one to get started.
          </p>
        )}
        {sorted.map((note) => (
          <div
            key={note.id}
            onClick={() => onSelect(note.id)}
            className={`p-3 mx-2 my-1 rounded-md cursor-pointer transition-colors group ${
              note.id === activeId
                ? 'bg-dark-accent/15 border border-dark-accent/30'
                : 'hover:bg-dark-border/50 border border-transparent'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-dark-text truncate">
                  {note.title || 'Untitled'}
                </p>
                <p className="text-xs text-dark-text-muted mt-1">
                  {new Date(note.updatedAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(note.id);
                }}
                className="opacity-0 group-hover:opacity-100 text-dark-danger hover:text-dark-danger-hover text-xs px-1.5 py-0.5 rounded transition-all cursor-pointer"
                title="Delete note"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
