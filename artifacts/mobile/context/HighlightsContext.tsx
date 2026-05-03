import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type HighlightColor = "yellow" | "green" | "blue" | "pink" | "purple";

export interface Highlight {
  id: string;
  bookId: number;
  chapter: number;
  verse: number;
  color: HighlightColor;
  timestamp: number;
}

export const HIGHLIGHT_SWATCHES: Record<HighlightColor, { light: string; dark: string }> = {
  yellow: { light: "#FFF9C4", dark: "#3A3000" },
  green:  { light: "#DCEDC8", dark: "#0E2A06" },
  blue:   { light: "#BBDEFB", dark: "#061A30" },
  pink:   { light: "#FCE4EC", dark: "#30060F" },
  purple: { light: "#EDE7F6", dark: "#1A0830" },
};

export const SWATCH_DOTS: Record<HighlightColor, string> = {
  yellow: "#F9A825",
  green:  "#558B2F",
  blue:   "#1565C0",
  pink:   "#C62828",
  purple: "#6A1B9A",
};

interface HighlightsContextType {
  highlights: Highlight[];
  addHighlight: (bookId: number, chapter: number, verse: number, color: HighlightColor) => void;
  removeHighlight: (bookId: number, chapter: number, verse: number) => void;
  getHighlight: (bookId: number, chapter: number, verse: number) => Highlight | undefined;
}

const HighlightsContext = createContext<HighlightsContextType | null>(null);
const STORAGE_KEY = "@bible_highlights";

export function HighlightsProvider({ children }: { children: React.ReactNode }) {
  const [highlights, setHighlights] = useState<Highlight[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((v) => { if (v) setHighlights(JSON.parse(v)); })
      .catch(() => {});
  }, []);

  const persist = (updated: Highlight[]) => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated)).catch(() => {});
  };

  const addHighlight = useCallback(
    (bookId: number, chapter: number, verse: number, color: HighlightColor) => {
      setHighlights((prev) => {
        const filtered = prev.filter(
          (h) => !(h.bookId === bookId && h.chapter === chapter && h.verse === verse)
        );
        const updated: Highlight[] = [
          ...filtered,
          { id: `${bookId}-${chapter}-${verse}`, bookId, chapter, verse, color, timestamp: Date.now() },
        ];
        persist(updated);
        return updated;
      });
    },
    []
  );

  const removeHighlight = useCallback(
    (bookId: number, chapter: number, verse: number) => {
      setHighlights((prev) => {
        const updated = prev.filter(
          (h) => !(h.bookId === bookId && h.chapter === chapter && h.verse === verse)
        );
        persist(updated);
        return updated;
      });
    },
    []
  );

  const getHighlight = useCallback(
    (bookId: number, chapter: number, verse: number) =>
      highlights.find(
        (h) => h.bookId === bookId && h.chapter === chapter && h.verse === verse
      ),
    [highlights]
  );

  return (
    <HighlightsContext.Provider value={{ highlights, addHighlight, removeHighlight, getHighlight }}>
      {children}
    </HighlightsContext.Provider>
  );
}

export function useHighlights() {
  const ctx = useContext(HighlightsContext);
  if (!ctx) throw new Error("useHighlights must be used within HighlightsProvider");
  return ctx;
}
