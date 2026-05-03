import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export interface JournalEntry {
  id: string;
  title: string;
  body: string;
  verseRef?: string;
  bookId?: number;
  bookName?: string;
  chapter?: number;
  verse?: number;
  createdAt: number;
  updatedAt: number;
}

interface JournalContextType {
  entries: JournalEntry[];
  addEntry: (entry: Omit<JournalEntry, "id" | "createdAt" | "updatedAt">) => JournalEntry;
  updateEntry: (id: string, updates: Partial<Omit<JournalEntry, "id" | "createdAt">>) => void;
  deleteEntry: (id: string) => void;
  getEntry: (id: string) => JournalEntry | undefined;
}

const JournalContext = createContext<JournalContextType | null>(null);
const STORAGE_KEY = "@bible_journal_v1";

export function JournalProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<JournalEntry[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then(v => { if (v) setEntries(JSON.parse(v)); })
      .catch(() => {});
  }, []);

  const persist = (updated: JournalEntry[]) =>
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated)).catch(() => {});

  const addEntry = useCallback((entry: Omit<JournalEntry, "id" | "createdAt" | "updatedAt">): JournalEntry => {
    const newEntry: JournalEntry = {
      ...entry,
      id: `je-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setEntries(prev => {
      const updated = [newEntry, ...prev];
      persist(updated);
      return updated;
    });
    return newEntry;
  }, []);

  const updateEntry = useCallback((id: string, updates: Partial<Omit<JournalEntry, "id" | "createdAt">>) => {
    setEntries(prev => {
      const updated = prev.map(e =>
        e.id === id ? { ...e, ...updates, updatedAt: Date.now() } : e
      );
      persist(updated);
      return updated;
    });
  }, []);

  const deleteEntry = useCallback((id: string) => {
    setEntries(prev => {
      const updated = prev.filter(e => e.id !== id);
      persist(updated);
      return updated;
    });
  }, []);

  const getEntry = useCallback(
    (id: string) => entries.find(e => e.id === id),
    [entries]
  );

  return (
    <JournalContext.Provider value={{ entries, addEntry, updateEntry, deleteEntry, getEntry }}>
      {children}
    </JournalContext.Provider>
  );
}

export function useJournal() {
  const ctx = useContext(JournalContext);
  if (!ctx) throw new Error("useJournal must be used within JournalProvider");
  return ctx;
}
