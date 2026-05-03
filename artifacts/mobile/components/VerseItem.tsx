import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useCallback, useMemo, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type TextStyle,
} from "react-native";

import { type BibleBook, isCommonWord, lookupWordDefinition } from "@/constants/bible";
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

// Tokenise: keep real words and whitespace runs as separate tokens
function tokenise(text: string): string[] {
  return text.trim().split(/(\s+)/);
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

  const bookmarked  = isBookmarked(book.id, chapter, verse);
  const hasCrossRef = hasCrossRefs(book.id, chapter, verse);

  // Only look up definitions for English translations
  const isOriginalLang = translation === "greek" || translation === "hebrew" || translation === "lxx";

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

  const tokens = useMemo(() => tokenise(text), [text]);
  const lineHeight = fontSize * 1.95;

  // Pre-compute which words have definitions so we don't call lookupWordDefinition inside render
  const hasDefinition = useMemo<boolean[]>(() => {
    if (isOriginalLang) return tokens.map(() => false);
    return tokens.map((tok) => {
      if (/^\s+$/.test(tok)) return false;
      const clean = tok.replace(/[^a-zA-Z]/g, "");
      if (clean.length < 2 || isCommonWord(clean)) return false;
      return lookupWordDefinition(clean, book.testament) !== null;
    });
  }, [tokens, isOriginalLang, book.testament]);

  const bodyFont   = "Lora_400Regular";
  const italicFont = "Lora_400Regular_Italic";

  const verseNumStyle: TextStyle = {
    color: hasCrossRef ? colors.accent : colors.mutedForeground,
    fontSize: fontSize * 0.65,
    fontFamily: "Inter_600SemiBold",
    lineHeight,
    paddingRight: 7,
    paddingTop: (lineHeight - fontSize * 0.65) / 2,
    includeFontPadding: false,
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
        {/* Verse number */}
        <Text style={verseNumStyle}>{verse}</Text>

        {/* Words */}
        <View style={styles.wordsWrap}>
          {tokens.map((token, i) => {
            // Whitespace token — render as plain spacer
            if (/^\s+$/.test(token)) {
              return (
                <Text key={i} style={{ fontSize, lineHeight, fontFamily: bodyFont, includeFontPadding: false }}>
                  {" "}
                </Text>
              );
            }

            const hasDef = hasDefinition[i];
            const clean = token.replace(/[^a-zA-Z]/g, "");

            return (
              <Pressable
                key={i}
                onLongPress={() => {
                  if (clean.length < 2) return;
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  onWordTap(clean);
                }}
                delayLongPress={380}
                style={({ pressed }) => [pressed && !isCommonWord(clean) && styles.wordPressed]}
              >
                <Text
                  style={{
                    color: hasDef ? colors.definitionColor : colors.foreground,
                    fontSize,
                    lineHeight,
                    fontFamily: hasDef ? italicFont : bodyFont,
                    includeFontPadding: false,
                    textDecorationLine: hasDef ? "underline" : "none",
                    textDecorationStyle: hasDef ? "dotted" : undefined,
                    textDecorationColor: hasDef ? colors.definitionColor : undefined,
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
    paddingVertical: 5,
  },
  bookmarked: {
    borderLeftWidth: 2,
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
