import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useCallback, useMemo, useState } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  type TextStyle,
} from "react-native";

import { type BibleBook, isCommonWord, lookupWordDefinition } from "@/constants/bible";
import { hasCrossRefs } from "@/constants/crossRefs";
import { useBookmarks } from "@/context/BookmarksContext";
import {
  type HighlightColor,
  HIGHLIGHT_SWATCHES,
  SWATCH_DOTS,
  useHighlights,
} from "@/context/HighlightsContext";
import { useTags } from "@/context/TagsContext";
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
  onWatch: (verse: number) => void;
  onTag: (verse: number, text: string) => void;
  onJournal: (verse: number, text: string) => void;
}

const ALL_COLORS: HighlightColor[] = ["yellow", "green", "blue", "pink", "purple"];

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
  onWatch,
  onTag,
  onJournal,
}: Props) {
  const colors = useColors();
  const isDark = useColorScheme() === "dark";
  const { isBookmarked, addBookmark, removeBookmark, getBookmarkId } = useBookmarks();
  const { addHighlight, removeHighlight, getHighlight } = useHighlights();
  const { isTagged, tags, getTaggedVerse } = useTags();

  const [showActions, setShowActions] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);

  const bookmarked   = isBookmarked(book.id, chapter, verse);
  const hasCrossRef  = hasCrossRefs(book.id, chapter, verse);
  const highlight    = getHighlight(book.id, chapter, verse);
  const tagged       = isTagged(book.id, chapter, verse);
  const taggedVerse  = tagged ? getTaggedVerse(book.id, chapter, verse) : undefined;
  const firstTagColor = taggedVerse
    ? (tags.find(t => t.id === taggedVerse.tags[0])?.color ?? colors.accent)
    : undefined;

  const isOriginalLang = translation === "greek" || translation === "hebrew" || translation === "lxx";

  const highlightBg = highlight
    ? (isDark ? HIGHLIGHT_SWATCHES[highlight.color].dark : HIGHLIGHT_SWATCHES[highlight.color].light)
    : undefined;

  const handleVerseTap = useCallback(() => {
    Haptics.selectionAsync();
    setShowColorPicker(false);
    setShowActions((v) => !v);
  }, []);

  const handleLanguage = useCallback(() => {
    setShowActions(false);
    setShowColorPicker(false);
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
    setShowColorPicker(false);
  }, [bookmarked, book, chapter, verse, text, translation, addBookmark, removeBookmark, getBookmarkId]);

  const handleCrossRef = useCallback(() => {
    setShowActions(false);
    setShowColorPicker(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onCrossRef(verse);
  }, [verse, onCrossRef]);

  const handleWatch = useCallback(() => {
    setShowActions(false);
    setShowColorPicker(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onWatch(verse);
  }, [verse, onWatch]);

  const handleTag = useCallback(() => {
    setShowActions(false);
    setShowColorPicker(false);
    Haptics.selectionAsync();
    onTag(verse, text);
  }, [verse, text, onTag]);

  const handleJournal = useCallback(() => {
    setShowActions(false);
    setShowColorPicker(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onJournal(verse, text);
  }, [verse, text, onJournal]);

  const handleHighlightBtn = useCallback(() => {
    Haptics.selectionAsync();
    setShowColorPicker((v) => !v);
  }, []);

  const handlePickColor = useCallback((color: HighlightColor) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (highlight?.color === color) {
      removeHighlight(book.id, chapter, verse);
    } else {
      addHighlight(book.id, chapter, verse, color);
    }
    setShowColorPicker(false);
    setShowActions(false);
  }, [highlight, book.id, chapter, verse, addHighlight, removeHighlight]);

  const handleClearHighlight = useCallback(() => {
    Haptics.selectionAsync();
    removeHighlight(book.id, chapter, verse);
    setShowColorPicker(false);
    setShowActions(false);
  }, [book.id, chapter, verse, removeHighlight]);

  const tokens = useMemo(() => tokenise(text), [text]);
  const lineHeight = fontSize * 1.95;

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
        pressed && !showActions && { backgroundColor: colors.muted },
        bookmarked && styles.bookmarked,
        bookmarked && { borderLeftColor: colors.accent },
        highlightBg ? { backgroundColor: highlightBg } : undefined,
      ]}
    >
      <View style={styles.row}>
        <View style={styles.verseNumWrap}>
          <Text style={verseNumStyle}>{verse}</Text>
          {tagged && firstTagColor && (
            <View style={[styles.tagDot, { backgroundColor: firstTagColor }]} />
          )}
        </View>

        <View style={styles.wordsWrap}>
          {tokens.map((token, i) => {
            if (/^\s+$/.test(token)) {
              return (
                <Text key={i} style={{ fontSize, lineHeight, fontFamily: bodyFont, includeFontPadding: false }}>
                  {" "}
                </Text>
              );
            }
            const hasDef = hasDefinition[i];
            const clean  = token.replace(/[^a-zA-Z]/g, "");
            return (
              <Pressable
                key={i}
                onLongPress={() => {
                  if (clean.length < 2 || isCommonWord(clean)) return;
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

      {/* ── Actions row ── */}
      {showActions && !showColorPicker && (
        <View style={[styles.actions, { borderTopColor: colors.border }]}>
          <Pressable onPress={handleLanguage} style={({ pressed }) => [styles.actionBtn, { opacity: pressed ? 0.5 : 1 }]}>
            <Feather name="globe" size={13} color={colors.mutedForeground} />
            <Text style={[styles.actionText, { color: colors.foreground }]}>Languages</Text>
          </Pressable>

          <Text style={[styles.actionSep, { color: colors.border }]}>|</Text>

          <Pressable onPress={handleBookmark} style={({ pressed }) => [styles.actionBtn, { opacity: pressed ? 0.5 : 1 }]}>
            <Feather name="bookmark" size={13} color={bookmarked ? colors.accent : colors.mutedForeground} />
            <Text style={[styles.actionText, { color: colors.foreground }]}>
              {bookmarked ? "Remove" : "Bookmark"}
            </Text>
          </Pressable>

          <Text style={[styles.actionSep, { color: colors.border }]}>|</Text>

          <Pressable onPress={handleHighlightBtn} style={({ pressed }) => [styles.actionBtn, { opacity: pressed ? 0.5 : 1 }]}>
            {highlight ? (
              <View style={[styles.highlightDotSmall, { backgroundColor: SWATCH_DOTS[highlight.color] }]} />
            ) : (
              <Feather name="edit-2" size={13} color={colors.mutedForeground} />
            )}
            <Text style={[styles.actionText, { color: colors.foreground }]}>Highlight</Text>
          </Pressable>

          <Text style={[styles.actionSep, { color: colors.border }]}>|</Text>

          <Pressable onPress={handleTag} style={({ pressed }) => [styles.actionBtn, { opacity: pressed ? 0.5 : 1 }]}>
            <Feather name="tag" size={13} color={tagged ? colors.accent : colors.mutedForeground} />
            <Text style={[styles.actionText, { color: colors.foreground }]}>
              {tagged ? "Tagged" : "Tag"}
            </Text>
          </Pressable>

          <Text style={[styles.actionSep, { color: colors.border }]}>|</Text>

          <Pressable onPress={handleCrossRef} style={({ pressed }) => [styles.actionBtn, { opacity: pressed ? 0.5 : 1 }]}>
            <Feather name="git-branch" size={13} color={hasCrossRef ? colors.accent : colors.mutedForeground} />
            <Text style={[styles.actionText, { color: hasCrossRef ? colors.foreground : colors.mutedForeground }]}>
              Refs{hasCrossRef ? "" : " —"}
            </Text>
          </Pressable>

          <Text style={[styles.actionSep, { color: colors.border }]}>|</Text>

          <Pressable onPress={handleWatch} style={({ pressed }) => [styles.actionBtn, { opacity: pressed ? 0.5 : 1 }]}>
            <Feather name="play-circle" size={13} color="#FF0000" />
            <Text style={[styles.actionText, { color: colors.foreground }]}>Watch</Text>
          </Pressable>

          <Text style={[styles.actionSep, { color: colors.border }]}>|</Text>

          <Pressable onPress={handleJournal} style={({ pressed }) => [styles.actionBtn, { opacity: pressed ? 0.5 : 1 }]}>
            <Feather name="book-open" size={13} color={colors.mutedForeground} />
            <Text style={[styles.actionText, { color: colors.foreground }]}>Journal</Text>
          </Pressable>
        </View>
      )}

      {/* ── Color picker row ── */}
      {showActions && showColorPicker && (
        <View style={[styles.colorPicker, { borderTopColor: colors.border }]}>
          <Pressable onPress={() => setShowColorPicker(false)} style={styles.colorPickerBack}>
            <Feather name="arrow-left" size={13} color={colors.mutedForeground} />
          </Pressable>

          <View style={[styles.colorPickerDiv, { backgroundColor: colors.border }]} />

          {ALL_COLORS.map((color) => (
            <Pressable
              key={color}
              onPress={() => handlePickColor(color)}
              style={({ pressed }) => [styles.colorDotBtn, { opacity: pressed ? 0.6 : 1 }]}
            >
              <View
                style={[
                  styles.colorDot,
                  { backgroundColor: SWATCH_DOTS[color] },
                  highlight?.color === color && styles.colorDotActive,
                ]}
              />
            </Pressable>
          ))}

          {highlight && (
            <>
              <View style={[styles.colorPickerDiv, { backgroundColor: colors.border }]} />
              <Pressable onPress={handleClearHighlight} style={({ pressed }) => [styles.colorDotBtn, { opacity: pressed ? 0.5 : 1 }]}>
                <View style={[styles.colorDotClear, { borderColor: colors.mutedForeground }]}>
                  <Feather name="x" size={9} color={colors.mutedForeground} />
                </View>
              </Pressable>
            </>
          )}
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
  verseNumWrap: {
    alignItems: "center",
    gap: 3,
  },
  tagDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginTop: 1,
  },
  wordsWrap: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  wordPressed: { opacity: 0.4 },

  /* ── Actions row ── */
  actions: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: 8,
    paddingTop: 8,
    marginLeft: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 0,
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
    paddingHorizontal: 8,
    fontSize: 14,
  },
  highlightDotSmall: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },

  /* ── Color picker ── */
  colorPicker: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    paddingTop: 8,
    marginLeft: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 4,
  },
  colorPickerBack: {
    padding: 4,
  },
  colorPickerDiv: {
    width: StyleSheet.hairlineWidth,
    height: 18,
    marginHorizontal: 4,
  },
  colorDotBtn: {
    padding: 6,
  },
  colorDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  colorDotActive: {
    borderWidth: 2,
    borderColor: "rgba(0,0,0,0.35)",
    transform: [{ scale: 1.15 }],
  },
  colorDotClear: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
