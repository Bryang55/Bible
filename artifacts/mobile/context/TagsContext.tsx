import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export const TAG_PALETTE = [
  "#C9A84C", "#5B8DB8", "#6A9E6A", "#C97B5B",
  "#9B6AC9", "#C96A7B", "#5B9E99", "#8B7355",
];

export interface Tag {
  id: string;
  name: string;
  color: string;
  createdAt: number;
}

export interface TaggedVerse {
  id: string;
  bookId: number;
  bookName: string;
  chapter: number;
  verse: number;
  verseText: string;
  translation: string;
  tags: string[];
  createdAt: number;
}

interface TagsContextType {
  tags: Tag[];
  taggedVerses: TaggedVerse[];
  addTag: (name: string, color: string) => Tag;
  removeTag: (id: string) => void;
  saveVerseToCollections: (
    bookId: number, bookName: string, chapter: number, verse: number,
    verseText: string, translation: string, tagIds: string[]
  ) => void;
  removeTaggedVerse: (bookId: number, chapter: number, verse: number) => void;
  getTaggedVerse: (bookId: number, chapter: number, verse: number) => TaggedVerse | undefined;
  isTagged: (bookId: number, chapter: number, verse: number) => boolean;
  getVersesByTag: (tagId: string) => TaggedVerse[];
}

const TagsContext = createContext<TagsContextType | null>(null);
const TAGS_KEY = "@bible_tags_v1";
const TAGGED_VERSES_KEY = "@bible_tagged_verses_v1";

export function TagsProvider({ children }: { children: React.ReactNode }) {
  const [tags, setTags] = useState<Tag[]>([]);
  const [taggedVerses, setTaggedVerses] = useState<TaggedVerse[]>([]);

  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem(TAGS_KEY),
      AsyncStorage.getItem(TAGGED_VERSES_KEY),
    ]).then(([t, v]) => {
      if (t) setTags(JSON.parse(t));
      if (v) setTaggedVerses(JSON.parse(v));
    }).catch(() => {});
  }, []);

  const persistTags = (updated: Tag[]) =>
    AsyncStorage.setItem(TAGS_KEY, JSON.stringify(updated)).catch(() => {});

  const persistVerses = (updated: TaggedVerse[]) =>
    AsyncStorage.setItem(TAGGED_VERSES_KEY, JSON.stringify(updated)).catch(() => {});

  const addTag = useCallback((name: string, color: string): Tag => {
    const newTag: Tag = {
      id: `tag-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: name.trim(),
      color,
      createdAt: Date.now(),
    };
    setTags(prev => {
      const updated = [...prev, newTag];
      persistTags(updated);
      return updated;
    });
    return newTag;
  }, []);

  const removeTag = useCallback((id: string) => {
    setTags(prev => {
      const updated = prev.filter(t => t.id !== id);
      persistTags(updated);
      return updated;
    });
    setTaggedVerses(prev => {
      const updated = prev
        .map(v => ({ ...v, tags: v.tags.filter(t => t !== id) }))
        .filter(v => v.tags.length > 0);
      persistVerses(updated);
      return updated;
    });
  }, []);

  const saveVerseToCollections = useCallback((
    bookId: number, bookName: string, chapter: number, verse: number,
    verseText: string, translation: string, tagIds: string[]
  ) => {
    setTaggedVerses(prev => {
      const filtered = prev.filter(
        v => !(v.bookId === bookId && v.chapter === chapter && v.verse === verse)
      );
      if (tagIds.length === 0) {
        persistVerses(filtered);
        return filtered;
      }
      const entry: TaggedVerse = {
        id: `tv-${bookId}-${chapter}-${verse}`,
        bookId, bookName, chapter, verse, verseText, translation,
        tags: tagIds,
        createdAt: Date.now(),
      };
      const updated = [...filtered, entry];
      persistVerses(updated);
      return updated;
    });
  }, []);

  const removeTaggedVerse = useCallback((bookId: number, chapter: number, verse: number) => {
    setTaggedVerses(prev => {
      const updated = prev.filter(
        v => !(v.bookId === bookId && v.chapter === chapter && v.verse === verse)
      );
      persistVerses(updated);
      return updated;
    });
  }, []);

  const getTaggedVerse = useCallback(
    (bookId: number, chapter: number, verse: number) =>
      taggedVerses.find(v => v.bookId === bookId && v.chapter === chapter && v.verse === verse),
    [taggedVerses]
  );

  const isTagged = useCallback(
    (bookId: number, chapter: number, verse: number) =>
      taggedVerses.some(v => v.bookId === bookId && v.chapter === chapter && v.verse === verse),
    [taggedVerses]
  );

  const getVersesByTag = useCallback(
    (tagId: string) => taggedVerses.filter(v => v.tags.includes(tagId)),
    [taggedVerses]
  );

  return (
    <TagsContext.Provider value={{
      tags, taggedVerses, addTag, removeTag, saveVerseToCollections,
      removeTaggedVerse, getTaggedVerse, isTagged, getVersesByTag,
    }}>
      {children}
    </TagsContext.Provider>
  );
}

export function useTags() {
  const ctx = useContext(TagsContext);
  if (!ctx) throw new Error("useTags must be used within TagsProvider");
  return ctx;
}
