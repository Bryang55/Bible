import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type FontSize = "small" | "medium" | "large" | "xlarge";

export interface LastRead {
  bookId: number;
  bookName: string;
  chapter: number;
  translation: string;
  timestamp: number;
}

interface BibleContextType {
  translation: string;
  setTranslation: (t: string) => void;
  fontSize: FontSize;
  setFontSize: (s: FontSize) => void;
  lastRead: LastRead | null;
  setLastRead: (lr: LastRead) => void;
  recentlyRead: LastRead[];
  addToRecent: (lr: LastRead) => void;
  clearHistory: () => void;
}

const BibleContext = createContext<BibleContextType | null>(null);

const STORAGE_KEYS = {
  TRANSLATION: "@bible_translation",
  FONT_SIZE: "@bible_font_size",
  LAST_READ: "@bible_last_read",
  RECENTLY_READ: "@bible_recently_read",
};

export function BibleProvider({ children }: { children: React.ReactNode }) {
  const [translation, setTranslationState] = useState<string>("kjv");
  const [fontSize, setFontSizeState] = useState<FontSize>("medium");
  const [lastRead, setLastReadState] = useState<LastRead | null>(null);
  const [recentlyRead, setRecentlyRead] = useState<LastRead[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [t, fs, lr, rr] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.TRANSLATION),
          AsyncStorage.getItem(STORAGE_KEYS.FONT_SIZE),
          AsyncStorage.getItem(STORAGE_KEYS.LAST_READ),
          AsyncStorage.getItem(STORAGE_KEYS.RECENTLY_READ),
        ]);
        if (t) setTranslationState(t);
        if (fs) setFontSizeState(fs as FontSize);
        if (lr) setLastReadState(JSON.parse(lr));
        if (rr) setRecentlyRead(JSON.parse(rr));
      } catch {}
    };
    load();
  }, []);

  const setTranslation = useCallback(async (t: string) => {
    setTranslationState(t);
    await AsyncStorage.setItem(STORAGE_KEYS.TRANSLATION, t);
  }, []);

  const setFontSize = useCallback(async (s: FontSize) => {
    setFontSizeState(s);
    await AsyncStorage.setItem(STORAGE_KEYS.FONT_SIZE, s);
  }, []);

  const setLastRead = useCallback(async (lr: LastRead) => {
    setLastReadState(lr);
    await AsyncStorage.setItem(STORAGE_KEYS.LAST_READ, JSON.stringify(lr));
  }, []);

  const addToRecent = useCallback(
    async (lr: LastRead) => {
      const filtered = recentlyRead.filter(
        (r) => !(r.bookId === lr.bookId && r.chapter === lr.chapter)
      );
      const updated = [lr, ...filtered].slice(0, 10);
      setRecentlyRead(updated);
      await AsyncStorage.setItem(
        STORAGE_KEYS.RECENTLY_READ,
        JSON.stringify(updated)
      );
    },
    [recentlyRead]
  );

  const clearHistory = useCallback(async () => {
    setLastReadState(null);
    setRecentlyRead([]);
    await AsyncStorage.multiRemove([STORAGE_KEYS.LAST_READ, STORAGE_KEYS.RECENTLY_READ]);
  }, []);

  return (
    <BibleContext.Provider
      value={{
        translation,
        setTranslation,
        fontSize,
        setFontSize,
        lastRead,
        setLastRead,
        recentlyRead,
        addToRecent,
        clearHistory,
      }}
    >
      {children}
    </BibleContext.Provider>
  );
}

export function useBible() {
  const ctx = useContext(BibleContext);
  if (!ctx) throw new Error("useBible must be used within BibleProvider");
  return ctx;
}

export function getFontSize(size: FontSize): number {
  switch (size) {
    case "small": return 14;
    case "medium": return 17;
    case "large": return 20;
    case "xlarge": return 24;
  }
}
