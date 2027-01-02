import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'udaan-bookmarks';
const CHANGE_EVENT = 'shshkti-bookmarks-changed';

export function readBookmarks() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function writeBookmarks(ids) {
  const unique = [...new Set(ids.map(String))];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(unique));
  } catch {
    // Ignore storage quota / private mode errors
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: unique }));
  return unique;
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState(readBookmarks);

  useEffect(() => {
    const sync = () => setBookmarks(readBookmarks());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const toggleBookmark = useCallback((id) => {
    const key = String(id);
    setBookmarks((prev) => {
      const current = readBookmarks();
      const base = current.length > 0 ? current : prev;
      const next = base.includes(key)
        ? base.filter((item) => item !== key)
        : [...base, key];
      return writeBookmarks(next);
    });
  }, []);

  const isBookmarked = useCallback(
    (id) => bookmarks.includes(String(id)),
    [bookmarks]
  );

  return { bookmarks, toggleBookmark, isBookmarked };
}
