// Tiny progress store - tracks which challenge IDs have been completed and
// fires a window event when state changes so any UI can refresh. Backed by
// localStorage so progress survives a page refresh during the hike.
//
// Deliberately not a React hook: the popup DOM that needs to read/write
// progress is built imperatively inside MapLibre's Popup, where we don't
// have a React render scope. A plain module + custom event is simpler.

const STORAGE_KEY = 'tq.progress.v1';
const EVENT_NAME = 'tq-progress-change';

function loadFromStorage(): Set<string> {
  if (typeof localStorage === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return new Set();
    return new Set(arr.filter((x): x is string => typeof x === 'string'));
  } catch {
    return new Set();
  }
}

function persistAndNotify(s: Set<string>) {
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...s]));
    } catch {
      // Ignore storage failures - the in-memory set is still authoritative
      // for the current session.
    }
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  }
}

let cached: Set<string> | null = null;

function getSet(): Set<string> {
  if (cached === null) cached = loadFromStorage();
  return cached;
}

export function isCompleted(challengeId: string): boolean {
  return getSet().has(challengeId);
}

export function getCompletedIds(): string[] {
  return [...getSet()];
}

export function markCompleted(challengeId: string): void {
  const s = getSet();
  if (s.has(challengeId)) return;
  s.add(challengeId);
  persistAndNotify(s);
}

export function markUncompleted(challengeId: string): void {
  const s = getSet();
  if (!s.has(challengeId)) return;
  s.delete(challengeId);
  persistAndNotify(s);
}

export function clearAllProgress(): void {
  cached = new Set();
  persistAndNotify(cached);
}

// Subscribe to progress changes. Returns an unsubscribe function.
export function onProgressChange(handler: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(EVENT_NAME, handler);
  return () => window.removeEventListener(EVENT_NAME, handler);
}
