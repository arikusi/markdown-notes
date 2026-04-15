import type { Note } from './types';

const STORAGE_KEY = 'markdown-notes';

export function loadNotes(): Note[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveNotes(notes: Note[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

export function createNote(): Note {
  return {
    id: crypto.randomUUID(),
    title: 'Untitled',
    content: '# Untitled\n\nStart writing...',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}
