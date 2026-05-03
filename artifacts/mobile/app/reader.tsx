import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router, Stack, useLocalSearchParams } from "expo-router";
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  ActivityIndicator,
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { getBookById, BOOKS, type BibleBook } from "@/constants/bible";
import { useBible, getFontSize } from "@/context/BibleContext";
import { fetchChapter, type BibleVerse } from "@/services/bibleApi";
import LanguageModal from "@/components/LanguageModal";
import VerseItem from "@/components/VerseItem";
import WordDefinitionModal from "@/components/WordDefinitionModal";
import { useColors } from "@/hooks/useColors";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function ReaderScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const { bookId, bookName, chapter: chapterParam } = useLocalSearchParams<{
    bookId: string;
    bookName: string;
    chapter: string;
  }>();

  const { translation, fontSize: fontSizeKey, setLastRead, addToRecent } = useBible();

  const bookIdNum = Number(bookId);
  const initialChapter = Number(chapterParam);
  const book: BibleBook | undefined = getBookById(bookIdNum);

  const [localChapter, setLocalChapter] = useState(initialChapter);
  const [chapterCache, setChapterCache] = useState<Record<number, BibleVerse[] | "loading" | "error">>({});

  const [selectedVerse, setSelectedVerse] = useState<number | null>(null);
  const [selectedWord, setSelectedWord] = useState<string>("");
  const [langModalVisible, setLangModalVisible] = useState(false);
  const [wordModalVisible, setWordModalVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const scrollRef = useRef<ScrollView>(null);
  const isTransitioningRef = useRef(false);
  const fontSize = getFontSize(fontSizeKey);
  const isOT = book?.testament === "OT";
  const accentColor = isOT ? colors.otColor : colors.ntColor;

  const pages = React.useMemo(() => {
    if (!book) return [localChapter];
    const arr: number[] = [];
    if (localChapter > 1) arr.push(localChapter - 1);
    arr.push(localChapter);
    if (localChapter < book.chapters) arr.push(localChapter + 1);
    return arr;
  }, [localChapter, book]);

  const centerIndex = pages.indexOf(localChapter);

  const loadChapter = useCallback(async (ch: number) => {
    if (!book) return;
    if (chapterCache[ch] && chapterCache[ch] !== "error") return;
    setChapterCache((prev) => ({ ...prev, [ch]: "loading" }));
    try {
      const data = await fetchChapter(book.apiName, ch, translation);
      setChapterCache((prev) => ({ ...prev, [ch]: data }));
    } catch {
      setChapterCache((prev) => ({ ...prev, [ch]: "error" }));
    }
  }, [book, translation, chapterCache]);

  useEffect(() => {
    if (!book) return;
    loadChapter(localChapter);
    if (localChapter > 1) loadChapter(localChapter - 1);
    if (localChapter < book.chapters) loadChapter(localChapter + 1);
  }, [localChapter, book, translation]);

  useEffect(() => {
    setChapterCache({});
    setLocalChapter(initialChapter);
  }, [translation]);

  useEffect(() => {
    if (!book) return;
    const entry = {
      bookId: bookIdNum,
      bookName: book.name,
      chapter: localChapter,
      translation,
      timestamp: Date.now(),
    };
    setLastRead(entry);
    addToRecent(entry);
  }, [localChapter, bookIdNum, book, translation]);

  useEffect(() => {
    if (centerIndex >= 0) {
      scrollRef.current?.scrollTo({ x: centerIndex * SCREEN_WIDTH, animated: false });
    }
  }, [pages, centerIndex]);

  const handleMomentumScrollEnd = (e: any) => {
    if (isTransitioningRef.current || !book) return;
    const x = e.nativeEvent.contentOffset.x;
    const idx = Math.round(x / SCREEN_WIDTH);
    if (idx === centerIndex) return;

    isTransitioningRef.current = true;
    Haptics.selectionAsync();

    const newChapter = pages[idx];
    if (newChapter !== undefined && newChapter >= 1 && newChapter <= book.chapters) {
      setLocalChapter(newChapter);
    }
    setTimeout(() => { isTransitioningRef.current = false; }, 300);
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

  if (!book) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.mutedForeground }}>Book not found</Text>
      </View>
    );
  }

  const pageBackground = isDark ? "#0F1A26" : "#FAF6EE";

  return (
    <>
      <Stack.Screen
        options={{
          title: `${book.name}`,
          headerBackTitle: "Back",
          headerStyle: { backgroundColor: isDark ? "#0D1B2A" : "#FEF9EF" },
          headerTintColor: colors.foreground,
          headerRight: () => (
            <View style={styles.headerRight}>
              <View style={[styles.translationBadge, { backgroundColor: accentColor + "20" }]}>
                <Text style={[styles.translationText, { color: accentColor }]}>
                  {translation.toUpperCase()}
                </Text>
              </View>
            </View>
          ),
        }}
      />

      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          style={styles.pager}
          bounces={false}
          decelerationRate="fast"
        >
          {pages.map((ch) => {
            const data = chapterCache[ch];
            const isCurrentPage = ch === localChapter;

            return (
              <View key={ch} style={[styles.page, { width: SCREEN_WIDTH }]}>
                <View
                  style={[
                    styles.bookPage,
                    {
                      backgroundColor: pageBackground,
                      shadowColor: isDark ? "#000" : "#5A4020",
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.pageSpine,
                      { backgroundColor: accentColor },
                    ]}
                  />

                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[
                      styles.pageContent,
                      {
                        paddingBottom:
                          (Platform.OS === "web" ? 34 : insets.bottom) + 80,
                      },
                    ]}
                    scrollEnabled
                  >
                    <View style={styles.chapterHeading}>
                      <Text style={[styles.chapterBookName, { color: accentColor }]}>
                        {book.shortName}
                      </Text>
                      <Text style={[styles.chapterNumber, { color: colors.foreground }]}>
                        Chapter {ch}
                      </Text>
                      <View style={[styles.headingRule, { backgroundColor: accentColor + "40" }]} />
                      <Text style={[styles.langHint, { color: colors.mutedForeground }]}>
                        {isOT ? "Hebrew Scripture" : "Greek Scripture"} • tap verse for languages • long-press word for definition
                      </Text>
                    </View>

                    {!data || data === "loading" ? (
                      <View style={styles.pageCenter}>
                        <ActivityIndicator color={accentColor} />
                        <Text style={[styles.loadingText, { color: colors.mutedForeground }]}>
                          Loading chapter {ch}...
                        </Text>
                      </View>
                    ) : data === "error" ? (
                      <View style={styles.pageCenter}>
                        <Feather name="wifi-off" size={32} color={colors.mutedForeground} />
                        <Text style={[styles.errorText, { color: colors.mutedForeground }]}>
                          Failed to load
                        </Text>
                        <Pressable
                          onPress={() => {
                            setChapterCache((p) => { const n = {...p}; delete n[ch]; return n; });
                          }}
                          style={[styles.retryBtn, { backgroundColor: accentColor }]}
                        >
                          <Text style={{ color: "#fff", fontFamily: "Inter_600SemiBold", fontSize: 13 }}>
                            Retry
                          </Text>
                        </Pressable>
                      </View>
                    ) : (
                      <View style={styles.versesContainer}>
                        {(data as BibleVerse[]).map((v) => (
                          <VerseItem
                            key={v.verse}
                            book={book}
                            chapter={ch}
                            verse={v.verse}
                            text={v.text}
                            translation={translation}
                            fontSize={fontSize}
                            onVerseTap={handleVerseTap}
                            onWordTap={handleWordTap}
                          />
                        ))}
                        <View style={[styles.pageFooter, { borderTopColor: accentColor + "30" }]}>
                          <Text style={[styles.pageFooterText, { color: colors.mutedForeground }]}>
                            {book.name} {ch}
                          </Text>
                          <Text style={[styles.pageFooterDot, { color: accentColor + "60" }]}>•</Text>
                          <Text style={[styles.pageFooterText, { color: colors.mutedForeground }]}>
                            {translation.toUpperCase()}
                          </Text>
                        </View>
                      </View>
                    )}
                  </ScrollView>
                </View>
              </View>
            );
          })}
        </ScrollView>

        <View
          style={[
            styles.navBar,
            {
              backgroundColor: isDark ? "#0D1B2A" : "#FEF9EF",
              borderTopColor: colors.border,
              paddingBottom: Platform.OS === "web" ? 34 : insets.bottom,
            },
          ]}
        >
          <Pressable
            onPress={() => {
              if (localChapter > 1) {
                Haptics.selectionAsync();
                setLocalChapter((c) => c - 1);
              }
            }}
            disabled={localChapter <= 1}
            style={[
              styles.navBtn,
              {
                backgroundColor: localChapter > 1 ? colors.secondary : colors.muted,
                borderColor: colors.border,
              },
            ]}
          >
            <Feather
              name="chevron-left"
              size={18}
              color={localChapter > 1 ? colors.foreground : colors.mutedForeground}
            />
            <Text
              style={[
                styles.navText,
                { color: localChapter > 1 ? colors.foreground : colors.mutedForeground },
              ]}
            >
              {localChapter > 1 ? `Ch ${localChapter - 1}` : "Start"}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              router.push({
                pathname: "/chapters",
                params: { bookId, bookName },
              });
            }}
            style={[
              styles.chapterPill,
              { backgroundColor: accentColor, shadowColor: accentColor },
            ]}
          >
            <Text style={styles.chapterPillText}>{localChapter}</Text>
            <Text style={styles.chapterPillOf}>/ {book.chapters}</Text>
          </Pressable>

          <Pressable
            onPress={() => {
              if (localChapter < book.chapters) {
                Haptics.selectionAsync();
                setLocalChapter((c) => c + 1);
              }
            }}
            disabled={localChapter >= book.chapters}
            style={[
              styles.navBtn,
              {
                backgroundColor: localChapter < book.chapters ? colors.secondary : colors.muted,
                borderColor: colors.border,
                flexDirection: "row-reverse",
              },
            ]}
          >
            <Feather
              name="chevron-right"
              size={18}
              color={localChapter < book.chapters ? colors.foreground : colors.mutedForeground}
            />
            <Text
              style={[
                styles.navText,
                { color: localChapter < book.chapters ? colors.foreground : colors.mutedForeground },
              ]}
            >
              {localChapter < book.chapters ? `Ch ${localChapter + 1}` : "End"}
            </Text>
          </Pressable>
        </View>
      </View>

      {book && selectedVerse !== null && (
        <LanguageModal
          book={book}
          chapter={localChapter}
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
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  pager: { flex: 1 },
  page: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  bookPage: {
    flex: 1,
    borderRadius: 8,
    flexDirection: "row",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    overflow: "hidden",
  },
  pageSpine: {
    width: 4,
    alignSelf: "stretch",
  },
  pageContent: {
    flexGrow: 1,
  },
  chapterHeading: {
    alignItems: "center",
    paddingTop: 28,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  chapterBookName: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    letterSpacing: 3,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  chapterNumber: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    marginBottom: 12,
  },
  headingRule: {
    height: 1,
    width: 60,
    marginBottom: 10,
  },
  langHint: {
    fontSize: 10,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 15,
    letterSpacing: 0.1,
  },
  versesContainer: {
    paddingTop: 4,
  },
  pageFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    marginHorizontal: 20,
    paddingBottom: 8,
  },
  pageFooterText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    letterSpacing: 0.5,
  },
  pageFooterDot: { fontSize: 11 },
  pageCenter: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    minHeight: 200,
    paddingTop: 40,
  },
  loadingText: { fontSize: 13, fontFamily: "Inter_400Regular" },
  errorText: { fontSize: 14, fontFamily: "Inter_400Regular" },
  retryBtn: {
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 8,
    marginTop: 4,
  },
  headerRight: { flexDirection: "row" },
  translationBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  translationText: { fontSize: 12, fontFamily: "Inter_700Bold" },
  navBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 10,
    borderTopWidth: 1,
  },
  navBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingVertical: 11,
    borderRadius: 10,
    borderWidth: 1,
  },
  navText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  chapterPill: {
    flexDirection: "row",
    alignItems: "baseline",
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 10,
    gap: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  chapterPillText: { fontSize: 16, fontFamily: "Inter_700Bold", color: "#fff" },
  chapterPillOf: { fontSize: 11, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.7)" },
});
