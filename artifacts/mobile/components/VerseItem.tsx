import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useCallback, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type TextStyle,
  type ViewStyle,
} from "react-native";

import { type BibleBook, isCommonWord } from "@/constants/bible";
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
  }, []);

  const handleLanguage = useCallback(() => {
    setShowActions(false);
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

  const words = text.trim().split(/(\s+)/);
  const isOT = book.testament === "OT";

  const verseNumStyle: TextStyle = {
    color: colors.verseNumber,
    fontSize: fontSize * 0.72,
    fontFamily: "Inter_700Bold",
    lineHeight: fontSize * 1.8,
    paddingRight: 4,
  };

  const lineHeight = fontSize * 1.85;

  return (
    <Pressable
      onPress={handleVerseTap}
      style={({ pressed }) => [
        styles.container,
        bookmarked && { backgroundColor: colors.accent + "10" },
        pressed && { backgroundColor: colors.muted },
      ]}
    >
      <View style={styles.row}>
        <Text style={verseNumStyle}>{verse}</Text>
        <View style={[styles.wordsWrap, { paddingTop: (lineHeight - fontSize) / 4 }]}>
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
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  onWordTap(clean);
                }}
                delayLongPress={350}
                style={({ pressed }) => [
                  styles.wordPress,
                  pressed && !isCommon && { backgroundColor: colors.accent + "25", borderRadius: 3 },
                ]}
              >
                <Text
                  style={[
                    styles.wordText,
                    {
                      color: colors.foreground,
                      fontSize,
                      lineHeight,
                      fontFamily: "Inter_400Regular",
                    },
                  ]}
                >
                  {token}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {bookmarked && (
          <Feather
            name="bookmark"
            size={12}
            color={colors.accent}
            style={styles.bookmarkIcon}
          />
        )}
      </View>

      {showActions && (
        <View
          style={[
            styles.actions,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Pressable
            onPress={handleLanguage}
            style={[styles.actionBtn, { backgroundColor: isOT ? colors.otColor + "15" : colors.ntColor + "15" }]}
          >
            <Feather name="globe" size={13} color={isOT ? colors.otColor : colors.ntColor} />
            <Text style={[styles.actionText, { color: isOT ? colors.otColor : colors.ntColor }]}>
              Hebrew / Greek / LXX
            </Text>
          </Pressable>

          <Pressable
            onPress={handleBookmark}
            style={[styles.actionBtn, { backgroundColor: colors.accent + "15" }]}
          >
            <Feather
              name="bookmark"
              size={13}
              color={bookmarked ? colors.destructive : colors.accent}
            />
            <Text
              style={[
                styles.actionText,
                { color: bookmarked ? colors.destructive : colors.accent },
              ]}
            >
              {bookmarked ? "Remove" : "Bookmark"}
            </Text>
          </Pressable>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  wordsWrap: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  wordPress: {
    alignSelf: "flex-start",
  },
  wordText: {
    includeFontPadding: false,
    textAlignVertical: "top",
  },
  bookmarkIcon: {
    marginTop: 4,
    marginLeft: 4,
  },
  actions: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
    marginLeft: 20,
    padding: 8,
    borderRadius: 10,
    borderWidth: 1,
    flexWrap: "wrap",
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  actionText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
});
