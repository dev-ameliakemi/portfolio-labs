import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const STORAGE_KEY = 'arealens:saved';

type SavedAreasContextValue = {
  saved: string[];
  isSaved: (id: string) => boolean;
  toggle: (id: string) => void;
  count: number;
};

const SavedAreasContext = createContext<SavedAreasContextValue | null>(null);

function readInitial(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function SavedAreasProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>(() => readInitial());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      /* storage unavailable — ignore */
    }
  }, [saved]);

  const toggle = useCallback((id: string) => {
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev],
    );
  }, []);

  const isSaved = useCallback((id: string) => saved.includes(id), [saved]);

  const value = useMemo<SavedAreasContextValue>(
    () => ({ saved, isSaved, toggle, count: saved.length }),
    [saved, isSaved, toggle],
  );

  return <SavedAreasContext.Provider value={value}>{children}</SavedAreasContext.Provider>;
}

export function useSavedAreas(): SavedAreasContextValue {
  const ctx = useContext(SavedAreasContext);
  if (!ctx) throw new Error('useSavedAreas must be used within SavedAreasProvider');
  return ctx;
}
