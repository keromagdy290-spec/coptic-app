import { useEffect, useState } from "react";

const STORAGE_KEY = "coptic-app:alphabet-known";

function load(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export function useAlphabetProgress() {
  const [known, setKnown] = useState<Set<string>>(() => load());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...known]));
  }, [known]);

  function markKnown(id: string) {
    setKnown((prev) => new Set(prev).add(id));
  }

  function markUnknown(id: string) {
    setKnown((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }

  function toggle(id: string) {
    setKnown((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return { known, markKnown, markUnknown, toggle };
}
