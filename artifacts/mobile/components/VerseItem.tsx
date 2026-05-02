import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useCallback, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type TextStyle,
} from "react-native";

import { type BibleBook } from "@/constants/bible";
import { useBookmarks } from "@/context/BookmarksContext";
import { useColors } from "@/hooks/useColors";

interface Props {
  book: BibleBook;
  chapter: number;
  verse: number;
  text: string;
  translation: string;
  fontSize: number;
  onVerseTap: (verse: number) => void;
  onWordTap: (word: string) => void;
}

export default function VerseItem({
  book,
  chapter,
  verse,
  text,
  translation,
  fontSize,
  onVerseTap,
  onWordTap,
}: Props) {
  const colors = useColors();
  const { isBookmarked, addBookmark, removeBookmark, getBookmarkId } = useBookmarks();
  const [showActions, setShowActions] = useState(false);

  const bookmarked = isBookmarked(book.id, chapter, verse);

  const handleVerseTap = useCallback(() => {
    Haptics.selectionAsync();
    setShowActions((v) => !v);
    onVerseTap(verse);
  }, [verse, onVerseTap]);

  const handleBookmark = useCallback(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    if (bookmarked) {
      const id = getBookmarkId(book.id, chapter, verse);
      if (id) removeBookmark(id);
    } else {
      addBookmark({
        bookId: book.id,
        bookName: book.name,
        chapter,
        verse,
        verseText: text,
        translation,
      });
    }
    setShowActions(false);
  }, [bookmarked, book, chapter, verse, text, translation, addBookmark, removeBookmark, getBookmarkId]);

  const words = text.trim().split(/\s+/);

  const verseNumStyle: TextStyle = {
    color: colors.verseNumber,
    fontSize: fontSize * 0.75,
    fontFamily: "Inter_700Bold",
    lineHeight: fontSize * 1.6,
  };

  const wordStyle: TextStyle = {
    color: colors.foreground,
    fontSize,
    fontFamily: "Inter_400Regular",
    lineHeight: fontSize * 1.7,
  };

  return (
    <Pressable
      onPress={handleVerseTap}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: pressed ? colors.muted : "transparent",
          borderRadius: 8,
        },
      ]}
    >
      <Text>
        <Text style={verseNumStyle}>{verse} </Text>
        {words.map((word, i) => (
          <Text key={i}>
            <Pressable
              onLongPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                onWordTap(word.replace(/[^a-zA-Z]/g, ""));
              }}
              delayLongPress={400}
            >
              <Text style={wordStyle}>{word}</Text>
            </Pressable>
            {i < words.length - 1 ? <Text style={wordStyle}> </Text> : null}
          </Text>
        ))}
      </Text>

      {showActions && (
        <View
          style={[
            styles.actions,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Pressable
            onPress={handleBookmark}
            style={[styles.actionBtn, { backgroundColor: colors.secondary }]}
          >
            <Feather
              name={bookmarked ? "bookmark" : "bookmark"}
              size={14}
              color={bookmarked ? colors.accent : colors.mutedForeground}
            />
            <Text
              style={[
                styles.actionText,
                { color: bookmarked ? colors.accent : colors.mutedForeground },
              ]}
            >
              {bookmarked ? "Saved" : "Bookmark"}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              Haptics.selectionAsync();
              onVerseTap(verse);
              setShowActions(false);
            }}
            style={[styles.actionBtn, { backgroundColor: colors.secondary }]}
          >
            <Feather name="globe" size={14} color={colors.mutedForeground} />
            <Text style={[styles.actionText, { color: colors.mutedForeground }]}>
              Languages
            </Text>
          </Pressable>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  actions: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
    padding: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  actionText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
});
