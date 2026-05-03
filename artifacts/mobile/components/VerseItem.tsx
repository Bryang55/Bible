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

import { type BibleBook, isCommonWord } from "@/constants/bible";
import { hasCrossRefs } from "@/constants/crossRefs";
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
  onCrossRef: (verse: number) => void;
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
  onCrossRef,
}: Props) {
  const colors = useColors();
  const { isBookmarked, addBookmark, removeBookmark, getBookmarkId } = useBookmarks();
  const [showActions, setShowActions] = useState(false);

  const bookmarked = isBookmarked(book.id, chapter, verse);
  const hasCrossRef = hasCrossRefs(book.id, chapter, verse);

  const handleVerseTap = useCallback(() => {
    Haptics.selectionAsync();
    setShowActions((v) => !v);
  }, []);

  const handleLanguage = useCallback(() => {
    setShowActions(false);
    onVerseTap(verse);
  }, [verse, onVerseTap]);

  const handleBookmark = useCallback(() => {
    Haptics.selectionAsync();
    if (bookmarked) {
      const id = getBookmarkId(book.id, chapter, verse);
      if (id) removeBookmark(id);
    } else {
      addBookmark({ bookId: book.id, bookName: book.name, chapter, verse, verseText: text, translation });
    }
    setShowActions(false);
  }, [bookmarked, book, chapter, verse, text, translation, addBookmark, removeBookmark, getBookmarkId]);

  const handleCrossRef = useCallback(() => {
    setShowActions(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onCrossRef(verse);
  }, [verse, onCrossRef]);

  const words = text.trim().split(/(\s+)/);
  const lineHeight = fontSize * 1.9;

  const verseNumStyle: TextStyle = {
    color: hasCrossRef ? colors.accent : colors.mutedForeground,
    fontSize: fontSize * 0.68,
    fontFamily: hasCrossRef ? "Inter_600SemiBold" : "Inter_400Regular",
    lineHeight,
    paddingRight: 6,
    paddingTop: (lineHeight - fontSize) / 4,
  };

  return (
    <Pressable
      onPress={handleVerseTap}
      style={({ pressed }) => [
        styles.container,
        pressed && { backgroundColor: colors.muted },
        bookmarked && styles.bookmarked,
        bookmarked && { borderLeftColor: colors.accent },
      ]}
    >
      <View style={styles.row}>
        <Text style={verseNumStyle}>{verse}</Text>

        <View style={styles.wordsWrap}>
          {words.map((token, i) => {
            if (/^\s+$/.test(token)) {
              return <Text key={i} style={{ fontSize, lineHeight }}>{token}</Text>;
            }
            const clean = token.replace(/[^a-zA-Z]/g, "");
            const isCommon = isCommonWord(clean);

            return (
              <Pressable
                key={i}
                onLongPress={() => {
                  if (clean.length < 2) return;
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  onWordTap(clean);
                }}
                delayLongPress={400}
                style={({ pressed }) => [pressed && !isCommon && styles.wordPressed]}
              >
                <Text
                  style={{
                    color: colors.foreground,
                    fontSize,
                    lineHeight,
                    fontFamily: "Inter_400Regular",
                    includeFontPadding: false,
                  }}
                >
                  {token}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Actions row */}
      {showActions && (
        <View style={[styles.actions, { borderTopColor: colors.border }]}>
          <Pressable
            onPress={handleLanguage}
            style={({ pressed }) => [styles.actionBtn, { opacity: pressed ? 0.5 : 1 }]}
          >
            <Feather name="globe" size={13} color={colors.mutedForeground} />
            <Text style={[styles.actionText, { color: colors.foreground }]}>Languages</Text>
          </Pressable>

          <Text style={[styles.actionSep, { color: colors.border }]}>|</Text>

          <Pressable
            onPress={handleBookmark}
            style={({ pressed }) => [styles.actionBtn, { opacity: pressed ? 0.5 : 1 }]}
          >
            <Feather name="bookmark" size={13} color={colors.mutedForeground} />
            <Text style={[styles.actionText, { color: colors.foreground }]}>
              {bookmarked ? "Remove" : "Bookmark"}
            </Text>
          </Pressable>

          <Text style={[styles.actionSep, { color: colors.border }]}>|</Text>

          <Pressable
            onPress={handleCrossRef}
            style={({ pressed }) => [styles.actionBtn, { opacity: pressed ? 0.5 : 1 }]}
          >
            <Feather
              name="git-branch"
              size={13}
              color={hasCrossRef ? colors.accent : colors.mutedForeground}
            />
            <Text
              style={[
                styles.actionText,
                { color: hasCrossRef ? colors.foreground : colors.mutedForeground },
              ]}
            >
              References{hasCrossRef ? "" : " —"}
            </Text>
          </Pressable>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingVertical: 4,
  },
  bookmarked: {
    borderLeftWidth: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  verseNumPressed: { opacity: 0.4 },
  wordsWrap: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  wordPressed: { opacity: 0.4 },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    paddingTop: 8,
    marginLeft: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  actionText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  actionSep: {
    paddingHorizontal: 10,
    fontSize: 14,
  },
});
