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

import { getBookById, type BibleBook } from "@/constants/bible";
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

  const scrollRef = useRef<ScrollView>(null);
  const isTransitioningRef = useRef(false);
  const fontSize = getFontSize(fontSizeKey);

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
    const entry = { bookId: bookIdNum, bookName: book.name, chapter: localChapter, translation, timestamp: Date.now() };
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

  const pageBackground = isDark ? "#0F1A26" : "#FAFAF7";

  return (
    <>
      <Stack.Screen
        options={{
          title: book.name,
          headerBackTitle: "Back",
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.foreground,
          headerRight: () => (
            <Text style={[styles.headerTrans, { color: colors.mutedForeground }]}>
              {translation.toUpperCase()}
            </Text>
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
            return (
              <View key={ch} style={[styles.page, { width: SCREEN_WIDTH, backgroundColor: pageBackground }]}>
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={[
                    styles.pageContent,
                    { paddingBottom: (Platform.OS === "web" ? 34 : insets.bottom) + 80 },
                  ]}
                >
                  <View style={styles.chapterHeading}>
                    <Text style={[styles.chapterBook, { color: colors.mutedForeground }]}>
                      {book.name.toUpperCase()}
                    </Text>
                    <Text style={[styles.chapterNum, { color: colors.foreground }]}>{ch}</Text>
                    <View style={[styles.headingRule, { backgroundColor: colors.border }]} />
                  </View>

                  {!data || data === "loading" ? (
                    <View style={styles.pageCenter}>
                      <ActivityIndicator color={colors.mutedForeground} />
                    </View>
                  ) : data === "error" ? (
                    <View style={styles.pageCenter}>
                      <Text style={[styles.errorText, { color: colors.mutedForeground }]}>Failed to load</Text>
                      <Pressable
                        onPress={() => setChapterCache((p) => { const n = { ...p }; delete n[ch]; return n; })}
                        style={{ marginTop: 8 }}
                      >
                        <Text style={[styles.retryText, { color: colors.foreground }]}>Retry</Text>
                      </Pressable>
                    </View>
                  ) : (
                    <>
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
                      <View style={[styles.pageFooter, { borderTopColor: colors.border }]}>
                        <Text style={[styles.pageFooterText, { color: colors.mutedForeground }]}>
                          {book.name} {ch}  ·  {translation.toUpperCase()}
                        </Text>
                      </View>
                    </>
                  )}
                </ScrollView>
              </View>
            );
          })}
        </ScrollView>

        <View
          style={[
            styles.navBar,
            {
              backgroundColor: colors.background,
              borderTopColor: colors.border,
              paddingBottom: Platform.OS === "web" ? 16 : insets.bottom,
            },
          ]}
        >
          <Pressable
            onPress={() => {
              if (localChapter > 1) { Haptics.selectionAsync(); setLocalChapter((c) => c - 1); }
            }}
            disabled={localChapter <= 1}
            style={({ pressed }) => [styles.navBtn, { opacity: pressed || localChapter <= 1 ? 0.3 : 1 }]}
          >
            <Feather name="arrow-left" size={16} color={colors.foreground} />
            <Text style={[styles.navText, { color: colors.foreground }]}>
              {localChapter > 1 ? `Ch ${localChapter - 1}` : ""}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.push({ pathname: "/chapters", params: { bookId, bookName } })}
            style={({ pressed }) => [styles.navCenter, { opacity: pressed ? 0.5 : 1 }]}
          >
            <Text style={[styles.navChapter, { color: colors.foreground }]}>{localChapter}</Text>
            <Text style={[styles.navOf, { color: colors.mutedForeground }]}>/ {book.chapters}</Text>
          </Pressable>

          <Pressable
            onPress={() => {
              if (localChapter < book.chapters) { Haptics.selectionAsync(); setLocalChapter((c) => c + 1); }
            }}
            disabled={localChapter >= book.chapters}
            style={({ pressed }) => [styles.navBtnRight, { opacity: pressed || localChapter >= book.chapters ? 0.3 : 1 }]}
          >
            <Text style={[styles.navText, { color: colors.foreground }]}>
              {localChapter < book.chapters ? `Ch ${localChapter + 1}` : ""}
            </Text>
            <Feather name="arrow-right" size={16} color={colors.foreground} />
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
  page: { flex: 1 },
  pageContent: { flexGrow: 1 },
  chapterHeading: {
    alignItems: "center",
    paddingTop: 36,
    paddingBottom: 24,
  },
  chapterBook: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 3,
    marginBottom: 8,
  },
  chapterNum: {
    fontSize: 48,
    fontFamily: "Inter_700Bold",
    lineHeight: 52,
    marginBottom: 16,
    letterSpacing: -1,
  },
  headingRule: { width: 40, height: StyleSheet.hairlineWidth },
  pageCenter: { alignItems: "center", justifyContent: "center", paddingTop: 60, gap: 12 },
  errorText: { fontSize: 14, fontFamily: "Inter_400Regular" },
  retryText: { fontSize: 14, fontFamily: "Inter_500Medium" },
  pageFooter: {
    alignItems: "center",
    marginTop: 32,
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    marginHorizontal: 24,
    paddingBottom: 8,
  },
  pageFooterText: { fontSize: 11, fontFamily: "Inter_400Regular", letterSpacing: 0.5 },
  headerTrans: { fontSize: 12, fontFamily: "Inter_400Regular", letterSpacing: 1 },
  navBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  navBtn: { flex: 1, flexDirection: "row", alignItems: "center", gap: 8 },
  navBtnRight: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 8 },
  navText: { fontSize: 13, fontFamily: "Inter_400Regular" },
  navCenter: { flexDirection: "row", alignItems: "baseline", gap: 3, paddingHorizontal: 20, paddingBottom: 2 },
  navChapter: { fontSize: 20, fontFamily: "Inter_700Bold" },
  navOf: { fontSize: 12, fontFamily: "Inter_400Regular" },
});
