// Typed localStorage helpers. The demo persists all mutable state here so a
// presenter can refresh the page and keep their session. There is no backend.

// Bump the version suffix whenever the persisted data shape changes so stale
// localStorage from an earlier build is ignored and fresh seeds load instead.
const NAMESPACE = 'paynova.v2';

export function storageKey(key: string): string {
  return `${NAMESPACE}:${key}`;
}

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(storageKey(key));
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(storageKey(key), JSON.stringify(value));
  } catch {
    // Ignore quota / serialization errors in the demo.
  }
}

export function clearStorage(): void {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(`${NAMESPACE}:`))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    // no-op
  }
}
