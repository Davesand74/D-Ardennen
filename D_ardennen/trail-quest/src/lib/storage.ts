import Dexie, { type EntityTable } from 'dexie';
import type { PhotoEntry, Progress } from '@/types';

// Single-row 'progress' table (id always 1) plus a photos table.
// Slice 1 only writes to neither — provided so later slices can land cleanly.

type ProgressRow = Progress & { id: 1 };

class TrailQuestDB extends Dexie {
  progress!: EntityTable<ProgressRow, 'id'>;
  photos!: EntityTable<PhotoEntry, 'id'>;

  constructor() {
    super('trail-quest');
    this.version(1).stores({
      progress: 'id',
      photos: 'id, challengeId, takenAt',
    });
  }
}

export const db = new TrailQuestDB();

export async function loadProgress(): Promise<Progress | null> {
  const row = await db.progress.get(1);
  if (!row) return null;
  const { id: _id, ...rest } = row;
  return rest;
}

export async function saveProgress(p: Progress): Promise<void> {
  await db.progress.put({ id: 1, ...p });
}
