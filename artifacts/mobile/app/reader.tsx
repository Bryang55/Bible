import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router, Stack, useLocalSearchParams } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { getBookById, type BibleBook } from "@/constants/bible";
import { useBible, getFontSize } from "@/context/BibleContext";
import { fetchChapter, type BibleVerse } from "@/services/bibleApi";
import LanguageModal from "@/components/LanguageModal";
import VerseItem from "@/components/VerseItem";
import WordDefinitionModal from "@/components/WordDefinitionModal";
import { useColors } from "@/hooks/useColors";

export default function ReaderScreen() {
  const colors = useColors();
  const { bookId, bookName, chapter: chapterParam } = useLocalSearchParams<{
    bookId: string;
    bookName: string;
    chapter: string;
  }>();

  const { translation, fontSize: fontSizeKey, setLastRead, addToRecent } = useBible();

  const bookIdNum = Number(bookId);
  const chapterNum = Number(chapterParam);
  const book: BibleBook | undefined = getBookById(bookIdNum);

  const [verses, setVerses] = useState<BibleVerse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedVerse, setSelectedVerse] = useState<number | null>(null);
  const [selectedWord, setSelectedWord] = useState<string>("");
  const [langModalVisible, setLangModalVisible] = useState(false);
  const [wordModalVisible, setWordModalVisible] = useState(false);

  const fontSize = getFontSize(fontSizeKey);
  const isOT = book?.testament === "OT";
  const accentColor = isOT ? colors.otColor : colors.ntColor;

  useEffect(() => {
    if (!book) return;
    loadChapter();
    const entry = {
      bookId: bookIdNum,
      bookName: book.name,
      chapter: chapterNum,
      translation,
      timestamp: Date.now(),
    };
    setLastRead(entry);
    addToRecent(entry);
  }, [bookIdNum, chapterNum, translation]);

  const loadChapter = async () => {
    if (!book) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchChapter(book.apiName, chapterNum, translation);
      setVerses(data);
    } catch {
      setError("Unable to load this chapter. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerseTap = useCallback((verse: number) => {
    setSelectedVerse(verse);
    setLangModalVisible(true);
  }, []);

  const handleWordTap = useCallback((word: string) => {
    if (!word.trim()) return;
    setSelectedWord(word);
    setWordModalVisible(true);
  }, []);

  const goToPrev = () => {
    if (chapterNum <= 1) return;
    Haptics.selectionAsync();
    router.replace({
      pathname: "/reader",
      params: { bookId, bookName, chapter: String(chapterNum - 1) },
    });
  };

  const goToNext = () => {
    if (!book || chapterNum >= book.chapters) return;
    Haptics.selectionAsync();
    router.replace({
      pathname: "/reader",
      params: { bookId, bookName, chapter: String(chapterNum + 1) },
    });
  };

  if (!book) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.mutedForeground }]}>
          Book not found
        </Text>
      </View>
    );
  }

  const canGoPrev = chapterNum > 1;
  const canGoNext = chapterNum < book.chapters;

  return (
    <>
      <Stack.Screen
        options={{
          title: `${book.name} ${chapterNum}`,
          headerBackTitle: "Back",
          headerRight: () => (
            <View style={styles.headerRight}>
              <View
                style={[
                  styles.translationBadge,
                  { backgroundColor: accentColor + "20" },
                ]}
              >
                <Text style={[styles.translationText, { color: accentColor }]}>
                  {translation.toUpperCase()}
                </Text>
              </View>
            </View>
          ),
        }}
      />

      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={[styles.loadingText, { color: colors.mutedForeground }]}>
              Loading {book.name} {chapterNum}...
            </Text>
          </View>
        ) : error ? (
          <View style={styles.center}>
            <Feather name="wifi-off" size={40} color={colors.mutedForeground} />
            <Text style={[styles.errorTitle, { color: colors.foreground }]}>
              Unable to Load
            </Text>
            <Text style={[styles.errorText, { color: colors.mutedForeground }]}>
              {error}
            </Text>
            <Pressable
              onPress={loadChapter}
              style={[styles.retryBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.retryText, { color: colors.primaryForeground }]}>
                Try Again
              </Text>
            </Pressable>
          </View>
        ) : (
          <>
            <View
              style={[
                styles.chapterHeader,
                { borderBottomColor: colors.border, borderLeftColor: accentColor },
              ]}
            >
              <Text style={[styles.chapterTitle, { color: colors.foreground }]}>
                {book.name}
              </Text>
              <Text style={[styles.chapterNum, { color: accentColor }]}>
                Chapter {chapterNum}
              </Text>
              <Text style={[styles.langNote, { color: colors.mutedForeground }]}>
                {isOT ? "Hebrew Scripture" : "Greek Scripture"} •{" "}
                Tap verse to view in original language • Long-press word for definition
              </Text>
            </View>

            <FlatList
              data={verses}
              keyExtractor={(item) => `${item.chapter}-${item.verse}`}
              contentContainerStyle={[
                styles.verseList,
                {
                  paddingBottom:
                    (Platform.OS === "web" ? 34 : 16) + 80,
                },
              ]}
              renderItem={({ item }) => (
                <VerseItem
                  book={book}
                  chapter={chapterNum}
                  verse={item.verse}
                  text={item.text}
                  translation={translation}
                  fontSize={fontSize}
                  onVerseTap={handleVerseTap}
                  onWordTap={handleWordTap}
                />
              )}
              ItemSeparatorComponent={() => (
                <View
                  style={[styles.separator, { backgroundColor: colors.border }]}
                />
              )}
            />

            <View
              style={[
                styles.navBar,
                {
                  backgroundColor: colors.background,
                  borderTopColor: colors.border,
                  paddingBottom: Platform.OS === "web" ? 34 : 16,
                },
              ]}
            >
              <Pressable
                onPress={goToPrev}
                disabled={!canGoPrev}
                style={[
                  styles.navBtn,
                  {
                    backgroundColor: canGoPrev ? colors.card : colors.muted,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Feather
                  name="chevron-left"
                  size={20}
                  color={canGoPrev ? colors.foreground : colors.mutedForeground}
                />
                <Text
                  style={[
                    styles.navText,
                    { color: canGoPrev ? colors.foreground : colors.mutedForeground },
                  ]}
                >
                  Previous
                </Text>
              </Pressable>

              <Pressable
                onPress={() => router.push({ pathname: "/chapters", params: { bookId, bookName } })}
                style={[
                  styles.chapterBtn,
                  { backgroundColor: accentColor + "20", borderColor: accentColor + "40" },
                ]}
              >
                <Text style={[styles.chapterBtnText, { color: accentColor }]}>
                  Ch {chapterNum}
                </Text>
              </Pressable>

              <Pressable
                onPress={goToNext}
                disabled={!canGoNext}
                style={[
                  styles.navBtn,
                  {
                    backgroundColor: canGoNext ? colors.card : colors.muted,
                    borderColor: colors.border,
                    flexDirection: "row-reverse",
                  },
                ]}
              >
                <Feather
                  name="chevron-right"
                  size={20}
                  color={canGoNext ? colors.foreground : colors.mutedForeground}
                />
                <Text
                  style={[
                    styles.navText,
                    { color: canGoNext ? colors.foreground : colors.mutedForeground },
                  ]}
                >
                  Next
                </Text>
              </Pressable>
            </View>
          </>
        )}
      </View>

      {book && selectedVerse !== null && (
        <LanguageModal
          book={book}
          chapter={chapterNum}
          verse={selectedVerse}
          visible={langModalVisible}
          onClose={() => setLangModalVisible(false)}
        />
      )}

      <WordDefinitionModal
        word={selectedWord}
        testament={book.testament}
        visible={wordModalVisible}
        onClose={() => setWordModalVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 24,
  },
  loadingText: { fontSize: 14, fontFamily: "Inter_400Regular" },
  errorTitle: { fontSize: 18, fontFamily: "Inter_600SemiBold" },
  errorText: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center" },
  retryBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 8,
  },
  retryText: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  headerRight: { flexDirection: "row", alignItems: "center" },
  translationBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  translationText: { fontSize: 12, fontFamily: "Inter_700Bold" },
  chapterHeader: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderLeftWidth: 4,
    paddingLeft: 16,
  },
  chapterTitle: { fontSize: 22, fontFamily: "Inter_700Bold" },
  chapterNum: { fontSize: 15, fontFamily: "Inter_500Medium", marginTop: 2, marginBottom: 6 },
  langNote: { fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 17 },
  verseList: { paddingTop: 8 },
  separator: { height: 1, marginHorizontal: 16 },
  navBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  navBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  navText: { fontSize: 14, fontFamily: "Inter_500Medium" },
  chapterBtn: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  chapterBtnText: { fontSize: 14, fontFamily: "Inter_700Bold" },
});
