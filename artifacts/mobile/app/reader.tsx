import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router, Stack, useLocalSearchParams } from "expo-router";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { getBookById, TRANSLATIONS, type BibleBook } from "@/constants/bible";
import { getChapterTitle } from "@/constants/chapterTitles";
import { useBible, getFontSize } from "@/context/BibleContext";
import { fetchChapter, type BibleVerse } from "@/services/bibleApi";
import BibleVideosModal from "@/components/BibleVideosModal";
import CrossRefModal from "@/components/CrossRefModal";
import LanguageModal from "@/components/LanguageModal";
import VerseItem from "@/components/VerseItem";
import WordDefinitionModal from "@/components/WordDefinitionModal";
import { useColors } from "@/hooks/useColors";

type ColorPalette = ReturnType<typeof useColors>;
type CacheEntry = BibleVerse[] | "loading" | "error";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

function ck(ch: number, t: string) { return `${ch}|${t}`; }

export default function ReaderScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === "dark";

  const { bookId, bookName, chapter: chapterParam } = useLocalSearchParams<{
    bookId: string; bookName: string; chapter: string;
  }>();

  const { translation, fontSize: fontSizeKey, setFontSize, setLastRead, addToRecent } = useBible();

  const SIZES: import("@/context/BibleContext").FontSize[] = ["small", "medium", "large", "xlarge"];
  const sizeIndex = SIZES.indexOf(fontSizeKey);
  const stepDown = () => { if (sizeIndex > 0) { Haptics.selectionAsync(); setFontSize(SIZES[sizeIndex - 1]); } };
  const stepUp   = () => { if (sizeIndex < SIZES.length - 1) { Haptics.selectionAsync(); setFontSize(SIZES[sizeIndex + 1]); } };

  const bookIdNum = Number(bookId);
  const initialChapter = Number(chapterParam);
  const book: BibleBook | undefined = getBookById(bookIdNum);

  const defaultParallel = book?.testament === "NT" ? "greek" : "hebrew";

  const [localChapter, setLocalChapter] = useState(initialChapter);
  const [cache, setCache] = useState<Record<string, CacheEntry>>({});
  const [parallel, setParallel] = useState(false);
  const [parallelTrans, setParallelTrans] = useState(defaultParallel);
  const [showPicker, setShowPicker] = useState(false);
  const [selectedVerse, setSelectedVerse] = useState<number | null>(null);
  const [selectedWord, setSelectedWord] = useState<string>("");
  const [langModalVisible, setLangModalVisible] = useState(false);
  const [wordModalVisible, setWordModalVisible] = useState(false);
  const [crossRefVerse, setCrossRefVerse] = useState<number | null>(null);
  const [crossRefVisible, setCrossRefVisible] = useState(false);
  const [watchVerse, setWatchVerse] = useState<number | null>(null);
  const [watchVisible, setWatchVisible] = useState(false);

  const pagerRef = useRef<FlatList<number>>(null);
  const isTransitioningRef = useRef(false);
  const cacheRef = useRef(cache);
  cacheRef.current = cache;

  const fontSize = getFontSize(fontSizeKey);
  const parallelFontSize = Math.max(fontSize - 2, 12);

  const pages = useMemo(() => {
    if (!book) return [localChapter];
    const arr: number[] = [];
    if (localChapter > 1) arr.push(localChapter - 1);
    arr.push(localChapter);
    if (localChapter < book.chapters) arr.push(localChapter + 1);
    return arr;
  }, [localChapter, book]);

  const centerIndex = pages.indexOf(localChapter);

  const availableParallelTranslations = useMemo(() => {
    if (!book) return TRANSLATIONS;
    return TRANSLATIONS.filter((t) =>
      book.testament === "OT" ? t.otAvailable !== false : t.ntAvailable !== false
    ).filter((t) => t.id !== translation);
  }, [book, translation]);

  const loadChapter = useCallback(async (ch: number, trans: string) => {
    if (!book) return;
    const key = ck(ch, trans);
    if (cacheRef.current[key] && cacheRef.current[key] !== "error") return;
    setCache((prev) => ({ ...prev, [key]: "loading" }));
    try {
      const data = await fetchChapter(book.apiName, ch, trans);
      setCache((prev) => ({ ...prev, [key]: data }));
    } catch {
      setCache((prev) => ({ ...prev, [key]: "error" }));
    }
  }, [book]);

  useEffect(() => {
    if (!book) return;
    const chapters = [localChapter];
    if (localChapter > 1) chapters.push(localChapter - 1);
    if (localChapter < book.chapters) chapters.push(localChapter + 1);
    for (const ch of chapters) {
      loadChapter(ch, translation);
      if (parallel) loadChapter(ch, parallelTrans);
    }
  }, [localChapter, book, translation, parallel, parallelTrans, loadChapter]);

  useEffect(() => {
    setCache({});
    setLocalChapter(initialChapter);
  }, [translation]);

  useEffect(() => {
    if (!book) return;
    const entry = { bookId: bookIdNum, bookName: book.name, chapter: localChapter, translation, timestamp: Date.now() };
    setLastRead(entry);
    addToRecent(entry);
  }, [localChapter]);

  useEffect(() => {
    const t = setTimeout(() => {
      if (centerIndex >= 0) {
        pagerRef.current?.scrollToIndex({ index: centerIndex, animated: false });
      }
    }, 0);
    return () => clearTimeout(t);
  }, [pages]);

  const handleMomentumScrollEnd = (e: { nativeEvent: { contentOffset: { x: number } } }) => {
    if (isTransitioningRef.current || !book) return;
    const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    if (idx === centerIndex) return;
    isTransitioningRef.current = true;
    Haptics.selectionAsync();
    const newCh = pages[idx];
    if (newCh !== undefined && newCh >= 1 && newCh <= book.chapters) {
      setLocalChapter(newCh);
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

  const handleCrossRef = useCallback((verse: number) => {
    setCrossRefVerse(verse);
    setCrossRefVisible(true);
  }, []);

  const handleWatch = useCallback((verse: number) => {
    setWatchVerse(verse);
    setWatchVisible(true);
  }, []);

  const toggleParallel = () => {
    Haptics.selectionAsync();
    setParallel((p) => !p);
    setShowPicker(false);
  };

  if (!book) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.mutedForeground }}>Book not found</Text>
      </View>
    );
  }

  const pageBg = isDark ? "#0F1A26" : "#FAFAF7";

  return (
    <>
      <Stack.Screen
        options={{
          title: book.name,
          headerBackTitle: "Back",
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.foreground,
          headerRight: () => (
            <View style={styles.headerRight}>
              <Text style={[styles.headerTrans, { color: colors.mutedForeground }]}>
                {translation.toUpperCase()}
              </Text>

              {/* Font size controls */}
              <View style={styles.fontSizeControl}>
                <Pressable
                  onPress={stepDown}
                  hitSlop={8}
                  style={({ pressed }) => [{ opacity: pressed || sizeIndex === 0 ? 0.35 : 1 }]}
                >
                  <Text style={[styles.fontSizeBtn, { color: colors.foreground, fontSize: 13 }]}>A</Text>
                </Pressable>
                <View style={[styles.fontSizeDivider, { backgroundColor: colors.border }]} />
                <Pressable
                  onPress={stepUp}
                  hitSlop={8}
                  style={({ pressed }) => [{ opacity: pressed || sizeIndex === SIZES.length - 1 ? 0.35 : 1 }]}
                >
                  <Text style={[styles.fontSizeBtn, { color: colors.foreground, fontSize: 18 }]}>A</Text>
                </Pressable>
              </View>

              <Pressable
                onPress={toggleParallel}
                hitSlop={10}
                style={({ pressed }) => [{ opacity: pressed ? 0.5 : parallel ? 1 : 0.45 }]}
              >
                <Feather name="columns" size={16} color={colors.foreground} />
              </Pressable>
            </View>
          ),
        }}
      />

      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <FlatList
          ref={pagerRef}
          data={pages}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          onScrollEndDrag={Platform.OS === "web" ? handleMomentumScrollEnd : undefined}
          style={styles.pager}
          bounces={false}
          keyExtractor={(ch) => String(ch)}
          getItemLayout={(_, index) => ({ length: SCREEN_WIDTH, offset: SCREEN_WIDTH * index, index })}
          initialScrollIndex={centerIndex}
          windowSize={3}
          maxToRenderPerBatch={1}
          removeClippedSubviews={false}
          renderItem={({ item: ch }) => {
            const primary = cache[ck(ch, translation)];
            const secondary = parallel ? cache[ck(ch, parallelTrans)] : undefined;
            const parallelTransObj = TRANSLATIONS.find((t) => t.id === parallelTrans);
            const isRTL = parallelTransObj?.language === "hebrew";

            return (
              <View style={[styles.page, { width: SCREEN_WIDTH, backgroundColor: pageBg }]}>
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={[
                    styles.pageContent,
                    { paddingBottom: (Platform.OS === "web" ? 34 : insets.bottom) + 80 },
                  ]}
                >
                  {/* ── Chapter heading ── */}
                  {(() => {
                    const title = getChapterTitle(book.id, ch);
                    return (
                      <View style={styles.chapterHeading}>
                        <Text style={[styles.chapterBook, { color: colors.mutedForeground }]}>
                          {book.name.toUpperCase()}
                        </Text>
                        <Text style={[styles.chapterNum, { color: colors.foreground }]}>{ch}</Text>
                        {title ? (
                          <Text style={[styles.chapterTitle, { color: colors.mutedForeground }]}>
                            {title}
                          </Text>
                        ) : null}
                        <View style={[styles.headingRule, { backgroundColor: colors.border, marginTop: title ? 14 : 0 }]} />
                      </View>
                    );
                  })()}

                  {/* ── Parallel column header ── */}
                  {parallel && (
                    <View style={[styles.colHeader, { borderBottomColor: colors.border }]}>
                      <Text style={[styles.colLabel, { color: colors.mutedForeground }]}>
                        {translation.toUpperCase()}
                      </Text>
                      <View style={[styles.colHeaderDivider, { backgroundColor: colors.border }]} />
                      <Pressable
                        onPress={() => setShowPicker((v) => !v)}
                        style={({ pressed }) => [styles.colLabelBtn, { opacity: pressed ? 0.5 : 1 }]}
                      >
                        <Text style={[styles.colLabel, { color: colors.foreground }]}>
                          {parallelTransObj?.short ?? parallelTrans.toUpperCase()}
                        </Text>
                        <Feather name="chevron-down" size={10} color={colors.mutedForeground} />
                      </Pressable>
                    </View>
                  )}

                  {/* ── Translation picker ── */}
                  {parallel && showPicker && (
                    <View style={[styles.picker, { backgroundColor: colors.background, borderColor: colors.border }]}>
                      {availableParallelTranslations.map((t, i, arr) => (
                        <React.Fragment key={t.id}>
                          <Pressable
                            onPress={() => { Haptics.selectionAsync(); setParallelTrans(t.id); setShowPicker(false); }}
                            style={({ pressed }) => [styles.pickerRow, { opacity: pressed ? 0.5 : 1 }]}
                          >
                            <Text style={[styles.pickerShort, { color: colors.mutedForeground }]}>{t.short}</Text>
                            <Text style={[styles.pickerName, { color: colors.foreground }]}>{t.name}</Text>
                            {t.isOriginal && (
                              <Text style={[styles.pickerOrig, { color: colors.mutedForeground }]}>original</Text>
                            )}
                            {parallelTrans === t.id && (
                              <Feather name="check" size={13} color={colors.foreground} />
                            )}
                          </Pressable>
                          {i < arr.length - 1 && (
                            <View style={[styles.pickerRule, { backgroundColor: colors.border }]} />
                          )}
                        </React.Fragment>
                      ))}
                    </View>
                  )}

                  {/* ── Content ── */}
                  {(!primary || primary === "loading") ? (
                    <View style={styles.pageCenter}>
                      <ActivityIndicator color={colors.mutedForeground} />
                    </View>
                  ) : primary === "error" ? (
                    <View style={styles.pageCenter}>
                      <Text style={[styles.errorText, { color: colors.mutedForeground }]}>Failed to load</Text>
                      <Pressable
                        onPress={() => setCache((p) => { const n = { ...p }; delete n[ck(ch, translation)]; return n; })}
                        style={{ marginTop: 8 }}
                      >
                        <Text style={[styles.retryText, { color: colors.foreground }]}>Retry</Text>
                      </Pressable>
                    </View>
                  ) : parallel ? (
                    /* ─── PARALLEL MODE ─── */
                    <View>
                      {(primary as BibleVerse[]).map((v) => {
                        const v2 = Array.isArray(secondary)
                          ? (secondary as BibleVerse[]).find((s) => s.verse === v.verse)
                          : null;
                        return (
                          <Pressable
                            key={v.verse}
                            onPress={() => { setSelectedVerse(v.verse); setLangModalVisible(true); }}
                            style={({ pressed }) => [
                              styles.parallelRow,
                              { borderBottomColor: colors.border, opacity: pressed ? 0.6 : 1 },
                            ]}
                          >
                            <Text style={[styles.parallelNum, { color: colors.mutedForeground, fontSize: parallelFontSize * 0.68 }]}>
                              {v.verse}
                            </Text>
                            <View style={styles.parallelCol}>
                              <Text style={[styles.parallelText, { color: colors.foreground, fontSize: parallelFontSize, lineHeight: parallelFontSize * 1.85 }]}>
                                {v.text.trim()}
                              </Text>
                            </View>
                            <View style={[styles.parallelDivider, { backgroundColor: colors.border }]} />
                            <View style={styles.parallelCol}>
                              {!secondary || secondary === "loading" ? (
                                <ActivityIndicator color={colors.mutedForeground} size="small" style={{ marginTop: 2 }} />
                              ) : secondary === "error" ? (
                                <Text style={[styles.parallelText, { color: colors.mutedForeground, fontSize: parallelFontSize }]}>—</Text>
                              ) : v2 ? (
                                <Text style={[styles.parallelText, { color: colors.foreground, fontSize: parallelFontSize, lineHeight: parallelFontSize * 1.85, writingDirection: isRTL ? "rtl" : "ltr" }]}>
                                  {v2.text.trim()}
                                </Text>
                              ) : (
                                <Text style={[styles.parallelText, { color: colors.mutedForeground, fontSize: parallelFontSize }]}>—</Text>
                              )}
                            </View>
                          </Pressable>
                        );
                      })}
                      <PageFooter book={book} ch={ch} translation={translation} colors={colors} parallelShort={parallelTransObj?.short} />
                    </View>
                  ) : (
                    /* ─── SINGLE MODE ─── */
                    <>
                      {(primary as BibleVerse[]).map((v) => (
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
                          onCrossRef={handleCrossRef}
                          onWatch={handleWatch}
                        />
                      ))}
                      <PageFooter book={book} ch={ch} translation={translation} colors={colors} />
                    </>
                  )}
                </ScrollView>
              </View>
            );
          }}
        />

        {/* ── Nav bar ── */}
        <View style={[styles.navBar, { backgroundColor: colors.background, borderTopColor: colors.border, paddingBottom: Platform.OS === "web" ? 16 : insets.bottom }]}>
          <Pressable
            onPress={() => { if (localChapter > 1) { Haptics.selectionAsync(); setLocalChapter((c) => c - 1); } }}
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
            onPress={() => { if (localChapter < book.chapters) { Haptics.selectionAsync(); setLocalChapter((c) => c + 1); } }}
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
        <LanguageModal book={book} chapter={localChapter} verse={selectedVerse} visible={langModalVisible} onClose={() => setLangModalVisible(false)} />
      )}
      <WordDefinitionModal word={selectedWord} testament={book.testament} visible={wordModalVisible} onClose={() => setWordModalVisible(false)} />
      {book && crossRefVerse !== null && (
        <CrossRefModal
          book={book}
          chapter={localChapter}
          verse={crossRefVerse}
          visible={crossRefVisible}
          onClose={() => setCrossRefVisible(false)}
        />
      )}
      {book && watchVerse !== null && (
        <BibleVideosModal
          book={book}
          chapter={localChapter}
          verse={watchVerse}
          visible={watchVisible}
          onClose={() => setWatchVisible(false)}
        />
      )}
    </>
  );
}

/* ─── Page footer ─── */
interface FooterProps {
  book: BibleBook;
  ch: number;
  translation: string;
  colors: ColorPalette;
  parallelShort?: string;
}

function PageFooter({ book, ch, translation, colors, parallelShort }: FooterProps) {
  return (
    <View style={[styles.pageFooter, { borderTopColor: colors.border }]}>
      <Text style={[styles.pageFooterText, { color: colors.mutedForeground }]}>
        {book.name} {ch}{"  ·  "}{translation.toUpperCase()}
        {parallelShort ? `  ·  ${parallelShort}` : ""}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  pager: { flex: 1 },
  page: { flex: 1 },
  pageContent: { flexGrow: 1 },

  /* Chapter heading */
  chapterHeading: { alignItems: "center", paddingTop: 36, paddingBottom: 20 },
  chapterBook: { fontSize: 10, fontFamily: "Inter_600SemiBold", letterSpacing: 3, marginBottom: 8 },
  chapterNum: { fontSize: 48, fontFamily: "Inter_700Bold", lineHeight: 52, marginBottom: 10, letterSpacing: -1 },
  chapterTitle: { fontSize: 13, fontFamily: "Lora_400Regular_Italic", letterSpacing: 0.2, textAlign: "center", paddingHorizontal: 32 },
  headingRule: { width: 40, height: StyleSheet.hairlineWidth },

  /* Parallel column header */
  colHeader: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginHorizontal: 16,
    marginBottom: 4,
    paddingBottom: 8,
  },
  colLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1, flex: 1 },
  colLabelBtn: { flexDirection: "row", alignItems: "center", gap: 4, flex: 1, justifyContent: "flex-end" },
  colHeaderDivider: { width: StyleSheet.hairlineWidth, height: 12, marginHorizontal: 12 },

  /* Picker */
  picker: { marginHorizontal: 16, marginBottom: 8, borderWidth: StyleSheet.hairlineWidth, borderRadius: 4, overflow: "hidden" },
  pickerRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 11, gap: 10 },
  pickerShort: { width: 40, fontSize: 12, fontFamily: "Inter_600SemiBold", letterSpacing: 0.5 },
  pickerName: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular" },
  pickerOrig: { fontSize: 11, fontFamily: "Inter_400Regular" },
  pickerRule: { height: StyleSheet.hairlineWidth, marginHorizontal: 14 },

  /* Parallel verse rows */
  parallelRow: { flexDirection: "row", alignItems: "flex-start", paddingHorizontal: 12, paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth },
  parallelNum: { width: 18, fontFamily: "Inter_400Regular", paddingTop: 3, marginRight: 4 },
  parallelCol: { flex: 1, paddingHorizontal: 4 },
  parallelDivider: { width: StyleSheet.hairlineWidth, alignSelf: "stretch", marginHorizontal: 4 },
  parallelText: { fontFamily: "Inter_400Regular" },

  /* Loading / error */
  pageCenter: { alignItems: "center", justifyContent: "center", paddingTop: 60, gap: 12 },
  errorText: { fontSize: 14, fontFamily: "Inter_400Regular" },
  retryText: { fontSize: 14, fontFamily: "Inter_500Medium" },

  /* Page footer */
  pageFooter: { alignItems: "center", marginTop: 32, paddingTop: 16, borderTopWidth: StyleSheet.hairlineWidth, marginHorizontal: 24, paddingBottom: 8 },
  pageFooterText: { fontSize: 11, fontFamily: "Inter_400Regular", letterSpacing: 0.5 },

  /* Header */
  headerRight: { flexDirection: "row", alignItems: "center", gap: 14 },
  headerTrans: { fontSize: 12, fontFamily: "Inter_400Regular", letterSpacing: 1 },
  fontSizeControl: { flexDirection: "row", alignItems: "center", gap: 0, borderWidth: StyleSheet.hairlineWidth, borderColor: "rgba(128,128,128,0.35)", borderRadius: 4, overflow: "hidden" },
  fontSizeBtn: { fontFamily: "Inter_600SemiBold", lineHeight: 22, paddingHorizontal: 7 },
  fontSizeDivider: { width: StyleSheet.hairlineWidth, height: 18 },

  /* Nav bar */
  navBar: { flexDirection: "row", alignItems: "center", paddingHorizontal: 24, paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth },
  navBtn: { flex: 1, flexDirection: "row", alignItems: "center", gap: 8 },
  navBtnRight: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 8 },
  navText: { fontSize: 13, fontFamily: "Inter_400Regular" },
  navCenter: { flexDirection: "row", alignItems: "baseline", gap: 3, paddingHorizontal: 20, paddingBottom: 2 },
  navChapter: { fontSize: 20, fontFamily: "Inter_700Bold" },
  navOf: { fontSize: 12, fontFamily: "Inter_400Regular" },
});
