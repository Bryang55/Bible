import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export interface Bookmark {
  id: string;
  bookId: number;
  bookName: string;
  chapter: number;
  verse: number;
  verseText: string;
  translation: string;
  note?: string;
  createdAt: number;
}

interface BookmarksContextType {
  bookmarks: Bookmark[];
  addBookmark: (bm: Omit<Bookmark, "id" | "createdAt">) => void;
  removeBookmark: (id: string) => void;
  isBookmarked: (bookId: number, chapter: number, verse: number) => boolean;
  getBookmarkId: (bookId: number, chapter: number, verse: number) => string | null;
}

const BookmarksContext = createContext<BookmarksContextType | null>(null);

const STORAGE_KEY = "@bible_bookmarks";

export function BookmarksProvider({ children }: { children: React.ReactNode }) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) setBookmarks(JSON.parse(stored));
      } catch {}
    };
    load();
  }, []);

  const save = useCallback(async (bms: Bookmark[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(bms));
    } catch {}
  }, []);

  const addBookmark = useCallback(
    (bm: Omit<Bookmark, "id" | "createdAt">) => {
      const newBm: Bookmark = {
        ...bm,
        id: `${bm.bookId}-${bm.chapter}-${bm.verse}-${Date.now()}`,
        createdAt: Date.now(),
      };
      const updated = [newBm, ...bookmarks];
      setBookmarks(updated);
      save(updated);
    },
    [bookmarks, save]
  );

  const removeBookmark = useCallback(
    (id: string) => {
      const updated = bookmarks.filter((b) => b.id !== id);
      setBookmarks(updated);
      save(updated);
    },
    [bookmarks, save]
  );

  const isBookmarked = useCallback(
    (bookId: number, chapter: number, verse: number) =>
      bookmarks.some(
        (b) => b.bookId === bookId && b.chapter === chapter && b.verse === verse
      ),
    [bookmarks]
  );

  const getBookmarkId = useCallback(
    (bookId: number, chapter: number, verse: number) => {
      const bm = bookmarks.find(
        (b) => b.bookId === bookId && b.chapter === chapter && b.verse === verse
      );
      return bm?.id ?? null;
    },
    [bookmarks]
  );

  return (
    <BookmarksContext.Provider
      value={{ bookmarks, addBookmark, removeBookmark, isBookmarked, getBookmarkId }}
    >
      {children}
    </BookmarksContext.Provider>
  );
}

export function useBookmarks() {
  const ctx = useContext(BookmarksContext);
  if (!ctx) throw new Error("useBookmarks must be used within BookmarksProvider");
  return ctx;
}
