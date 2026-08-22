"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Client-side favourites ("Moja lista") persisted in localStorage.
 *
 * Stored as an array of entry ids. A small event-based sync keeps multiple
 * mounted components (e.g. the header count and a word's heart button) in
 * agreement within the same tab, and the native `storage` event keeps other
 * tabs in sync.
 */
const STORAGE_KEY = "sk:favorites";
const SYNC_EVENT = "sk:favorites-changed";

function read(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function write(ids: string[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  window.dispatchEvent(new Event(SYNC_EVENT));
}

export function useFavorites() {
  const [ids, setIds] = useState<string[]>([]);
  // Avoid hydration mismatch: only trust localStorage after mount.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setIds(read());
    setReady(true);

    const sync = () => setIds(read());
    window.addEventListener(SYNC_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SYNC_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isFavorite = useCallback((id: string) => ids.includes(id), [ids]);

  const toggle = useCallback((id: string) => {
    const current = read();
    const next = current.includes(id)
      ? current.filter((x) => x !== id)
      : [...current, id];
    write(next);
    setIds(next);
  }, []);

  return { ids, isFavorite, toggle, ready, count: ids.length };
}
