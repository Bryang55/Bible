import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router, Stack, useLocalSearchParams } from "expo-router";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  FlatList,
  Modal,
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
import { hasCrossRefs } from "@/constants/crossRefs";
import { useBookmarks } from "@/context/BookmarksContext";
import { useBible, getFontSize } from "@/context/BibleContext";
import { type HighlightColor, HIGHLIGHT_SWATCHES, SWATCH_DOTS, useHighlights } from "@/context/HighlightsContext";
import { fetchChapter, type BibleVerse } from "@/services/bibleApi";
import BibleVideosModal from "@/components/BibleVideosModal";
import CrossRefModal from "@/components/CrossRefModal";
import TagVerseModal from "@/components/TagVerseModal";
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

  const { bookId, bookName, chapter: chapterParam, backLabel } = useLocalSearchParams<{
    bookId: string; bookName: string; chapter: string; backLabel?: string;
  }>();

  const { translation, setTranslation, fontSize: fontSizeKey, setFontSize, setLastRead, addToRecent } = useBible();
  const { isBookmarked, addBookmark, removeBookmark, getBookmarkId } = useBookmarks();
  const { addHighlight, removeHighlight, getHighlight } = useHighlights();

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
  const [parallelPickerVisible, setParallelPickerVisible] = useState(false);
  const [activeParallelVerse, setActiveParallelVerse] = useState<number | null>(null);
  const [showParallelColors, setShowParallelColors] = useState(false);
  const [selectedVerse, setSelectedVerse] = useState<number | null>(null);
  const [selectedWord, setSelectedWord] = useState<string>("");
  const [langModalVisible, setLangModalVisible] = useState(false);
  const [wordModalVisible, setWordModalVisible] = useState(false);
  const [crossRefVerse, setCrossRefVerse] = useState<number | null>(null);
  const [crossRefVisible, setCrossRefVisible] = useState(false);
  const [watchVerse, setWatchVerse] = useState<number | null>(null);
  const [watchVisible, setWatchVisible] = useState(false);
  const [tagModalInfo, setTagModalInfo] = useState<{ verse: number; text: string } | null>(null);

  const [immersive, setImmersive] = useState(false);
  const [pagerHeight, setPagerHeight] = useState(Dimensions.get("window").height);
  const lastTapRef = useRef<number>(0);
  const hintOpacity = useRef(new Animated.Value(0)).current;

  const toggleImmersive = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setImmersive((prev) => {
      const next = !prev;
      if (next) {
        hintOpacity.setValue(1);
        Animated.sequence([
          Animated.delay(1200),
          Animated.timing(hintOpacity, { toValue: 0, duration: 600, useNativeDriver: Platform.OS !== "web" }),
        ]).start();
      }
      return next;
    });
  }, [hintOpacity]);

  const handlePageDoubleTap = useCallback(() => {
    const now = Date.now();
    if (now - lastTapRef.current < 500) {
      lastTapRef.current = 0;
      toggleImmersive();
    } else {
      lastTapRef.current = now;
    }
  }, [toggleImmersive]);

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

  const handleJournal = useCallback((verse: number, _verseText: string) => {
    if (!book) return;
    router.push({
      pathname: "/journal-entry",
      params: {
        id: "new",
        verseRef: `${book.name} ${localChapter}:${verse}`,
        bookName: book.name,
        chapter: String(localChapter),
        verse: String(verse),
      },
    });
  }, [book, localChapter]);

  const toggleParallel = () => {
    Haptics.selectionAsync();
    setParallel((p) => !p);
    setActiveParallelVerse(null);
    setShowParallelColors(false);
  };

  const handleSwapTranslations = () => {
    Haptics.selectionAsync();
    const prev = translation;
    setTranslation(parallelTrans);
    setParallelTrans(prev);
    setActiveParallelVerse(null);
    setShowParallelColors(false);
  };

  const ALL_HIGHLIGHT_COLORS: HighlightColor[] = ["yellow", "green", "blue", "pink", "purple"];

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
          headerShown: !immersive,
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

      <View
        style={[styles.container, { backgroundColor: colors.background }]}
        onLayout={(e) => setPagerHeight(e.nativeEvent.layout.height)}
      >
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
              <View style={{ width: SCREEN_WIDTH, height: pagerHeight, backgroundColor: pageBg }}>
                <ScrollView
                  style={{ flex: 1 }}
                  nestedScrollEnabled
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={[
                    styles.pageContent,
                    { paddingBottom: (Platform.OS === "web" ? 34 : insets.bottom) + (immersive ? 40 : 80) },
                  ]}
                >
                  {/* Page-wide double-tap → immersive (fires on empty space; verse Pressables win on verse text) */}
                  <Pressable onPress={handlePageDoubleTap} style={[styles.pageArea, { minHeight: pagerHeight }]}>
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
                        {TRANSLATIONS.find(t => t.id === translation)?.short ?? translation.toUpperCase()}
                      </Text>
                      <Pressable
                        onPress={handleSwapTranslations}
                        hitSlop={10}
                        style={({ pressed }) => [styles.colSwapBtn, { opacity: pressed ? 0.4 : 0.6 }]}
                      >
                        <Feather name="refresh-cw" size={11} color={colors.foreground} />
                      </Pressable>
                      <Pressable
                        onPress={() => setParallelPickerVisible(true)}
                        style={({ pressed }) => [styles.colLabelBtn, { opacity: pressed ? 0.5 : 1 }]}
                      >
                        <Text style={[styles.colLabel, { color: colors.foreground }]}>
                          {parallelTransObj?.short ?? parallelTrans.toUpperCase()}
                        </Text>
                        <Feather name="chevron-down" size={10} color={colors.mutedForeground} />
                      </Pressable>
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
                        const highlight = getHighlight(book.id, ch, v.verse);
                        const highlightBg = highlight
                          ? (isDark ? HIGHLIGHT_SWATCHES[highlight.color].dark : HIGHLIGHT_SWATCHES[highlight.color].light)
                          : undefined;
                        const bookmarked = isBookmarked(book.id, ch, v.verse);
                        const isActive = activeParallelVerse === v.verse;

                        return (
                          <View key={v.verse}>
                            <Pressable
                              onPress={() => {
                                Haptics.selectionAsync();
                                setShowParallelColors(false);
                                setActiveParallelVerse(isActive ? null : v.verse);
                              }}
                              style={({ pressed }) => [
                                styles.parallelRow,
                                { borderBottomColor: isActive ? "transparent" : colors.border },
                                highlightBg ? { backgroundColor: highlightBg } : undefined,
                                bookmarked && { borderLeftWidth: 2, borderLeftColor: colors.accent },
                                pressed && !isActive && { opacity: 0.6 },
                              ]}
                            >
                              <Text style={[styles.parallelNum, { color: hasCrossRefs(book.id, ch, v.verse) ? colors.accent : colors.mutedForeground, fontSize: parallelFontSize * 0.68 }]}>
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

                            {/* ── Parallel action bar ── */}
                            {isActive && (
                              <View style={[styles.parallelActions, { backgroundColor: colors.card, borderBottomColor: colors.border, borderTopColor: colors.border }]}>
                                {/* Bookmark */}
                                <Pressable
                                  hitSlop={6}
                                  onPress={() => {
                                    Haptics.selectionAsync();
                                    if (bookmarked) {
                                      const id = getBookmarkId(book.id, ch, v.verse);
                                      if (id) removeBookmark(id);
                                    } else {
                                      addBookmark({ bookId: book.id, bookName: book.name, chapter: ch, verse: v.verse, verseText: v.text, translation });
                                    }
                                    setActiveParallelVerse(null);
                                  }}
                                  style={({ pressed }) => [styles.parallelActionBtn, { opacity: pressed ? 0.4 : 1 }]}
                                >
                                  <Feather name="bookmark" size={15} color={bookmarked ? colors.accent : colors.foreground} />
                                </Pressable>

                                <View style={[styles.parallelActionDivider, { backgroundColor: colors.border }]} />

                                {/* Highlight */}
                                <Pressable
                                  hitSlop={6}
                                  onPress={() => { Haptics.selectionAsync(); setShowParallelColors(v => !v); }}
                                  style={({ pressed }) => [styles.parallelActionBtn, { opacity: pressed ? 0.4 : 1 }]}
                                >
                                  <Feather name="edit-2" size={15} color={highlight ? SWATCH_DOTS[highlight.color] : colors.foreground} />
                                </Pressable>

                                {/* Cross-refs */}
                                {hasCrossRefs(book.id, ch, v.verse) && (
                                  <>
                                    <View style={[styles.parallelActionDivider, { backgroundColor: colors.border }]} />
                                    <Pressable
                                      hitSlop={6}
                                      onPress={() => { setCrossRefVerse(v.verse); setCrossRefVisible(true); setActiveParallelVerse(null); }}
                                      style={({ pressed }) => [styles.parallelActionBtn, { opacity: pressed ? 0.4 : 1 }]}
                                    >
                                      <Feather name="link" size={15} color={colors.foreground} />
                                    </Pressable>
                                  </>
                                )}

                                <View style={[styles.parallelActionDivider, { backgroundColor: colors.border }]} />

                                {/* Watch */}
                                <Pressable
                                  hitSlop={6}
                                  onPress={() => { setWatchVerse(v.verse); setWatchVisible(true); setActiveParallelVerse(null); }}
                                  style={({ pressed }) => [styles.parallelActionBtn, { opacity: pressed ? 0.4 : 1 }]}
                                >
                                  <Feather name="youtube" size={15} color={colors.foreground} />
                                </Pressable>

                                <View style={[styles.parallelActionDivider, { backgroundColor: colors.border }]} />

                                {/* Language / Strongs */}
                                <Pressable
                                  hitSlop={6}
                                  onPress={() => { setSelectedVerse(v.verse); setLangModalVisible(true); setActiveParallelVerse(null); }}
                                  style={({ pressed }) => [styles.parallelActionBtn, { opacity: pressed ? 0.4 : 1 }]}
                                >
                                  <Feather name="globe" size={15} color={colors.foreground} />
                                </Pressable>
                              </View>
                            )}

                            {/* ── Highlight color picker ── */}
                            {isActive && showParallelColors && (
                              <View style={[styles.parallelColorRow, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
                                {highlight && (
                                  <Pressable
                                    hitSlop={6}
                                    onPress={() => { Haptics.selectionAsync(); removeHighlight(book.id, ch, v.verse); setShowParallelColors(false); setActiveParallelVerse(null); }}
                                    style={({ pressed }) => [styles.parallelColorClear, { borderColor: colors.border, opacity: pressed ? 0.5 : 1 }]}
                                  >
                                    <Feather name="x" size={12} color={colors.mutedForeground} />
                                  </Pressable>
                                )}
                                {ALL_HIGHLIGHT_COLORS.map((col) => (
                                  <Pressable
                                    key={col}
                                    hitSlop={6}
                                    onPress={() => {
                                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                                      if (highlight?.color === col) {
                                        removeHighlight(book.id, ch, v.verse);
                                      } else {
                                        addHighlight(book.id, ch, v.verse, col);
                                      }
                                      setShowParallelColors(false);
                                      setActiveParallelVerse(null);
                                    }}
                                    style={({ pressed }) => [
                                      styles.parallelColorDot,
                                      { backgroundColor: SWATCH_DOTS[col], opacity: pressed ? 0.5 : 1 },
                                      highlight?.color === col && styles.parallelColorDotActive,
                                    ]}
                                  />
                                ))}
                              </View>
                            )}
                          </View>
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
                          onTag={(verseNum, text) => setTagModalInfo({ verse: verseNum, text })}
                          onJournal={handleJournal}
                        />
                      ))}
                      <PageFooter book={book} ch={ch} translation={translation} colors={colors} />
                    </>
                  )}
                  </Pressable>
                </ScrollView>
              </View>
            );
          }}
        />

        {/* ── Immersive hint ── */}
        {immersive && (
          <Animated.View
            style={[styles.immersiveHint, { opacity: hintOpacity }]}
            pointerEvents="none"
          >
            <Text style={styles.immersiveHintText}>double-tap chapter heading to exit</Text>
          </Animated.View>
        )}

        {/* ── Back history chip ── */}
        {!immersive && !!backLabel && (
          <Pressable
            onPress={() => { Haptics.selectionAsync(); router.back(); }}
            style={({ pressed }) => [
              styles.backChip,
              { backgroundColor: colors.secondary, borderColor: colors.border, opacity: pressed ? 0.6 : 1 },
            ]}
          >
            <Feather name="arrow-left" size={12} color={colors.accent} />
            <Text style={[styles.backChipText, { color: colors.accent }]} numberOfLines={1}>
              {backLabel}
            </Text>
          </Pressable>
        )}

        {/* ── Nav bar ── */}
        {!immersive && <View style={[styles.navBar, { backgroundColor: colors.background, borderTopColor: colors.border, paddingBottom: Platform.OS === "web" ? 16 : insets.bottom }]}>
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
        </View>}
      </View>

      {book && selectedVerse !== null && (
        <LanguageModal book={book} chapter={localChapter} verse={selectedVerse} visible={langModalVisible} onClose={() => setLangModalVisible(false)} />
      )}
      <WordDefinitionModal
        word={selectedWord}
        testament={book.testament}
        translation={translation}
        visible={wordModalVisible}
        onClose={() => setWordModalVisible(false)}
        onNavigate={(destBookId, destBookName, destChapter) => {
          setWordModalVisible(false);
          router.push({
            pathname: "/reader",
            params: {
              bookId: String(destBookId),
              bookName: destBookName,
              chapter: String(destChapter),
              backLabel: `${book.name} ${localChapter}`,
            },
          });
        }}
      />
      {book && crossRefVerse !== null && (
        <CrossRefModal
          book={book}
          chapter={localChapter}
          verse={crossRefVerse}
          visible={crossRefVisible}
          onClose={() => setCrossRefVisible(false)}
        />
      )}
      {book && tagModalInfo !== null && (
        <TagVerseModal
          visible={tagModalInfo !== null}
          bookId={book.id}
          bookName={book.name}
          chapter={localChapter}
          verse={tagModalInfo.verse}
          verseText={tagModalInfo.text}
          translation={translation}
          onClose={() => setTagModalInfo(null)}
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

      {/* ── Parallel translation picker modal ── */}
      <Modal
        visible={parallelPickerVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setParallelPickerVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setParallelPickerVisible(false)}
        />
        <View style={[styles.modalSheet, { backgroundColor: colors.background, borderTopColor: colors.border }]}>
          <View style={[styles.modalHandle, { backgroundColor: colors.border }]} />
          <Text style={[styles.modalTitle, { color: colors.mutedForeground }]}>PARALLEL TRANSLATION</Text>

          {/* Current primary reminder */}
          <View style={[styles.modalCurRow, { borderColor: colors.border }]}>
            <Text style={[styles.modalCurLabel, { color: colors.mutedForeground }]}>LEFT COLUMN</Text>
            <Text style={[styles.modalCurValue, { color: colors.foreground }]}>
              {TRANSLATIONS.find(t => t.id === translation)?.name ?? translation}
            </Text>
          </View>

          <ScrollView style={styles.modalList} showsVerticalScrollIndicator={false}>
            {/* Group: Original Languages */}
            <Text style={[styles.modalGroup, { color: colors.mutedForeground }]}>ORIGINAL LANGUAGES</Text>
            {availableParallelTranslations.filter(t => t.isOriginal).map((t, i, arr) => (
              <React.Fragment key={t.id}>
                <Pressable
                  onPress={() => { Haptics.selectionAsync(); setParallelTrans(t.id); setParallelPickerVisible(false); }}
                  style={({ pressed }) => [styles.modalRow, { opacity: pressed ? 0.5 : 1 }]}
                >
                  <Text style={[styles.modalShort, { color: colors.mutedForeground }]}>{t.short}</Text>
                  <Text style={[styles.modalName, { color: colors.foreground }]}>{t.name}</Text>
                  {parallelTrans === t.id && <Feather name="check" size={14} color={colors.accent} />}
                </Pressable>
                {i < arr.length - 1 && <View style={[styles.modalRule, { backgroundColor: colors.border }]} />}
              </React.Fragment>
            ))}

            {/* Group: English */}
            <Text style={[styles.modalGroup, { color: colors.mutedForeground }]}>ENGLISH</Text>
            {availableParallelTranslations.filter(t => t.language === "english").map((t, i, arr) => (
              <React.Fragment key={t.id}>
                <Pressable
                  onPress={() => { Haptics.selectionAsync(); setParallelTrans(t.id); setParallelPickerVisible(false); }}
                  style={({ pressed }) => [styles.modalRow, { opacity: pressed ? 0.5 : 1 }]}
                >
                  <Text style={[styles.modalShort, { color: colors.mutedForeground }]}>{t.short}</Text>
                  <Text style={[styles.modalName, { color: colors.foreground }]}>{t.name}</Text>
                  {parallelTrans === t.id && <Feather name="check" size={14} color={colors.accent} />}
                </Pressable>
                {i < arr.length - 1 && <View style={[styles.modalRule, { backgroundColor: colors.border }]} />}
              </React.Fragment>
            ))}

            {/* Group: Spanish */}
            {availableParallelTranslations.filter(t => t.language === "spanish").length > 0 && (
              <>
                <Text style={[styles.modalGroup, { color: colors.mutedForeground }]}>ESPAÑOL</Text>
                {availableParallelTranslations.filter(t => t.language === "spanish").map((t, i, arr) => (
                  <React.Fragment key={t.id}>
                    <Pressable
                      onPress={() => { Haptics.selectionAsync(); setParallelTrans(t.id); setParallelPickerVisible(false); }}
                      style={({ pressed }) => [styles.modalRow, { opacity: pressed ? 0.5 : 1 }]}
                    >
                      <Text style={[styles.modalShort, { color: colors.mutedForeground }]}>{t.short}</Text>
                      <Text style={[styles.modalName, { color: colors.foreground }]}>{t.name}</Text>
                      {parallelTrans === t.id && <Feather name="check" size={14} color={colors.accent} />}
                    </Pressable>
                    {i < arr.length - 1 && <View style={[styles.modalRule, { backgroundColor: colors.border }]} />}
                  </React.Fragment>
                ))}
              </>
            )}

            {/* Group: Portuguese */}
            {availableParallelTranslations.filter(t => t.language === "portuguese").length > 0 && (
              <>
                <Text style={[styles.modalGroup, { color: colors.mutedForeground }]}>PORTUGUÊS</Text>
                {availableParallelTranslations.filter(t => t.language === "portuguese").map((t, i, arr) => (
                  <React.Fragment key={t.id}>
                    <Pressable
                      onPress={() => { Haptics.selectionAsync(); setParallelTrans(t.id); setParallelPickerVisible(false); }}
                      style={({ pressed }) => [styles.modalRow, { opacity: pressed ? 0.5 : 1 }]}
                    >
                      <Text style={[styles.modalShort, { color: colors.mutedForeground }]}>{t.short}</Text>
                      <Text style={[styles.modalName, { color: colors.foreground }]}>{t.name}</Text>
                      {parallelTrans === t.id && <Feather name="check" size={14} color={colors.accent} />}
                    </Pressable>
                    {i < arr.length - 1 && <View style={[styles.modalRule, { backgroundColor: colors.border }]} />}
                  </React.Fragment>
                ))}
              </>
            )}

            {/* Group: French */}
            {availableParallelTranslations.filter(t => t.language === "french").length > 0 && (
              <>
                <Text style={[styles.modalGroup, { color: colors.mutedForeground }]}>FRANÇAIS</Text>
                {availableParallelTranslations.filter(t => t.language === "french").map((t, i, arr) => (
                  <React.Fragment key={t.id}>
                    <Pressable
                      onPress={() => { Haptics.selectionAsync(); setParallelTrans(t.id); setParallelPickerVisible(false); }}
                      style={({ pressed }) => [styles.modalRow, { opacity: pressed ? 0.5 : 1 }]}
                    >
                      <Text style={[styles.modalShort, { color: colors.mutedForeground }]}>{t.short}</Text>
                      <Text style={[styles.modalName, { color: colors.foreground }]}>{t.name}</Text>
                      {parallelTrans === t.id && <Feather name="check" size={14} color={colors.accent} />}
                    </Pressable>
                    {i < arr.length - 1 && <View style={[styles.modalRule, { backgroundColor: colors.border }]} />}
                  </React.Fragment>
                ))}
              </>
            )}

            <View style={{ height: 32 }} />
          </ScrollView>
        </View>
      </Modal>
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
  backChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    alignSelf: "flex-start",
    marginLeft: 16,
    marginBottom: 6,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 20,
  },
  backChipText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.2,
  },
  container: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  pager: { flex: 1 },
  page: { flex: 1 },
  pageScroll: { flex: 1 },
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
    gap: 10,
  },
  colLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1, flex: 1 },
  colLabelBtn: { flexDirection: "row", alignItems: "center", gap: 4, flex: 1, justifyContent: "flex-end" },
  colSwapBtn: { paddingHorizontal: 6 },

  /* Parallel verse rows */
  parallelRow: { flexDirection: "row", alignItems: "flex-start", paddingHorizontal: 12, paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth },
  parallelNum: { width: 18, fontFamily: "Inter_400Regular", paddingTop: 3, marginRight: 4 },
  parallelCol: { flex: 1, paddingHorizontal: 4 },
  parallelDivider: { width: StyleSheet.hairlineWidth, alignSelf: "stretch", marginHorizontal: 4 },
  parallelText: { fontFamily: "Lora_400Regular" },

  /* Parallel action bar */
  parallelActions: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 0,
  },
  parallelActionBtn: { flex: 1, alignItems: "center", paddingVertical: 4 },
  parallelActionDivider: { width: StyleSheet.hairlineWidth, height: 18 },

  /* Parallel highlight color row */
  parallelColorRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    gap: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  parallelColorDot: { width: 24, height: 24, borderRadius: 12 },
  parallelColorDotActive: { transform: [{ scale: 1.25 }] },
  parallelColorClear: { width: 24, height: 24, borderRadius: 12, borderWidth: 1, alignItems: "center", justifyContent: "center" },

  /* Translation picker modal */
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)" },
  modalSheet: {
    maxHeight: "72%",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    paddingTop: 10,
  },
  modalHandle: { width: 36, height: 4, borderRadius: 2, alignSelf: "center", marginBottom: 14 },
  modalTitle: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1.5, paddingHorizontal: 20, marginBottom: 10 },
  modalCurRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginBottom: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 8,
  },
  modalCurLabel: { fontSize: 10, fontFamily: "Inter_600SemiBold", letterSpacing: 1 },
  modalCurValue: { fontSize: 13, fontFamily: "Inter_500Medium" },
  modalList: { flex: 1 },
  modalGroup: { fontSize: 10, fontFamily: "Inter_600SemiBold", letterSpacing: 1.5, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 4 },
  modalRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingVertical: 13, gap: 12 },
  modalShort: { width: 42, fontSize: 12, fontFamily: "Inter_600SemiBold", letterSpacing: 0.5 },
  modalName: { flex: 1, fontSize: 15, fontFamily: "Inter_400Regular" },
  modalRule: { height: StyleSheet.hairlineWidth, marginHorizontal: 20 },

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

  /* Page-wide tap area */
  pageArea: { flexGrow: 1 },

  /* Immersive hint */
  immersiveHint: {
    position: "absolute",
    bottom: 24,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 10,
    pointerEvents: "none",
  } as any,
  immersiveHintText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    letterSpacing: 0.5,
    color: "rgba(128,128,128,0.7)",
  },
});
