import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BOOKS, type BibleBook } from "@/constants/bible";
import { useBible } from "@/context/BibleContext";
import { searchVerses, type BibleVerse } from "@/services/bibleApi";
import { useColors } from "@/hooks/useColors";

// ── Book alias map for reference parsing ─────────────────────────────────────
const ALIAS: Record<string, number> = {
  gen:1,gn:1, exo:2,ex:2,exod:2, lev:3, num:4,nu:4, deu:5,dt:5,deut:5,
  jos:6,josh:6, jdg:7,judg:7, rut:8, "1sa":9,"1sam":9, "2sa":10,"2sam":10,
  "1ki":11,"1kgs":11, "2ki":12,"2kgs":12,
  "1ch":13,"1chr":13, "2ch":14,"2chr":14,
  ezr:15, neh:16, est:17,esth:17, job:18,
  psa:19,ps:19,psalm:19,psalms:19,
  pro:20,prov:20, ecc:21,eccl:21,
  sng:22,song:22,sol:22,sos:22,
  isa:23, jer:24, lam:25,
  eze:26,ezek:26, dan:27, hos:28,
  joe:29,jl:29, amo:30, oba:31,ob:31,
  jon:32, mic:33, nah:34, hab:35,
  zep:36,zeph:36, hag:37, zec:38,zech:38, mal:39,
  mat:40,mt:40,matt:40, mar:41,mk:41,
  luk:42,lk:42, joh:43,jn:43, act:44,ac:44,
  rom:45, "1co":46,"1cor":46, "2co":47,"2cor":47,
  gal:48, eph:49, php:50,phil:50, col:51,
  "1th":52,"1thess":52, "2th":53,"2thess":53,
  "1ti":54,"1tim":54, "2ti":55,"2tim":55,
  tit:56, phm:57,phlm:57, heb:58,
  jam:59,jas:59, "1pe":60,"1pet":60, "2pe":61,"2pet":61,
  "1jn":62,"1joh":62, "2jn":63, "3jn":64,
  jud:65,jude:65, rev:66,apoc:66,
};

function findBook(q: string): BibleBook | null {
  const lower = q.toLowerCase().replace(/\.\s*/g, "").replace(/\s+/g, " ").trim();
  if (ALIAS[lower]) return BOOKS.find(b => b.id === ALIAS[lower]) ?? null;
  return (
    BOOKS.find(b => b.name.toLowerCase() === lower) ??
    BOOKS.find(b => b.shortName.toLowerCase() === lower) ??
    BOOKS.find(b => b.name.toLowerCase().startsWith(lower) && lower.length >= 3) ??
    null
  );
}

type ParsedRef = { book: BibleBook; chapter: number; verse?: number };

function parseRef(query: string): ParsedRef | null {
  const q = query.trim();
  // Pattern: optional-leading-number book-name space chapter optional(:verse)
  // e.g. "John 3:16", "1 Cor 13:4", "Ps 23", "Genesis 1:1"
  const m = q.match(/^((?:\d\s+)?\S+(?:\s+\S+)?)\s+(\d+)(?::(\d+))?$/i);
  if (!m) return null;
  const [, bookPart, chStr, vStr] = m;
  const book = findBook(bookPart.trim());
  if (!book) return null;
  const chapter = Number(chStr);
  if (chapter < 1 || chapter > book.chapters) return null;
  const verse = vStr ? Number(vStr) : undefined;
  return { book, chapter, verse };
}

// ── Popular passages shown when idle ─────────────────────────────────────────
const POPULAR = [
  { bookId: 43, bookName: "John",         chapter: 3,  verse: 16, label: "For God so loved the world…" },
  { bookId: 19, bookName: "Psalms",       chapter: 23, verse: 1,  label: "The LORD is my shepherd…" },
  { bookId: 45, bookName: "Romans",       chapter: 8,  verse: 28, label: "All things work together for good…" },
  { bookId: 23, bookName: "Isaiah",       chapter: 40, verse: 31, label: "They shall mount up with wings…" },
  { bookId: 43, bookName: "John",         chapter: 14, verse: 6,  label: "I am the way, the truth…" },
  { bookId: 50, bookName: "Philippians",  chapter: 4,  verse: 13, label: "I can do all things through Christ…" },
  { bookId: 24, bookName: "Jeremiah",     chapter: 29, verse: 11, label: "Plans to prosper you…" },
  { bookId: 19, bookName: "Psalms",       chapter: 46, verse: 10, label: "Be still, and know that I am God…" },
  { bookId: 20, bookName: "Proverbs",     chapter: 3,  verse: 5,  label: "Trust in the LORD with all your heart…" },
  { bookId: 40, bookName: "Matthew",      chapter: 11, verse: 28, label: "Come unto me, all ye that labour…" },
  { bookId: 49, bookName: "Ephesians",    chapter: 2,  verse: 8,  label: "By grace you have been saved…" },
  { bookId: 66, bookName: "Revelation",   chapter: 21, verse: 4,  label: "God shall wipe away all tears…" },
];

type ResultSection = { title: string; testament: "OT" | "NT"; data: BibleVerse[] };
type Testament = "All" | "OT" | "NT";

const SEARCH_TRANSLATIONS = ["kjv", "web", "asv"];

function groupResults(verses: BibleVerse[], filter: Testament): ResultSection[] {
  const filtered = filter === "All" ? verses : verses.filter(v => {
    const book = BOOKS.find(b =>
      b.name.toLowerCase() === v.book_name.toLowerCase() ||
      b.apiName.toLowerCase() === (v.book_id ?? "").toLowerCase()
    );
    return book?.testament === filter;
  });

  const map = new Map<string, ResultSection>();
  for (const v of filtered) {
    const name = v.book_name;
    if (!map.has(name)) {
      const book = BOOKS.find(b =>
        b.name.toLowerCase() === name.toLowerCase() ||
        b.apiName.toLowerCase() === (v.book_id ?? "").toLowerCase()
      );
      map.set(name, { title: name, testament: book?.testament ?? "NT", data: [] });
    }
    map.get(name)!.data.push(v);
  }
  return Array.from(map.values());
}

function HighlightText({ text, query, style }: { text: string; query: string; style: object }) {
  if (!query.trim()) return <Text style={style}>{text}</Text>;
  const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"));
  return (
    <Text style={style}>
      {parts.map((p, i) => (
        <Text key={i} style={p.toLowerCase() === query.toLowerCase() ? { fontFamily: "Inter_600SemiBold" } : {}}>
          {p}
        </Text>
      ))}
    </Text>
  );
}

export default function SearchScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { translation } = useBible();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const botPad = (Platform.OS === "web" ? 34 : insets.bottom) + 80;

  const [query, setQuery] = useState("");
  const [sections, setSections] = useState<ResultSection[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [filter, setFilter] = useState<Testament>("All");
  const [allResults, setAllResults] = useState<BibleVerse[]>([]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<TextInput>(null);

  const parsedRef = query.trim().length >= 2 ? parseRef(query) : null;
  const bookMatch = !parsedRef && query.trim().length >= 2
    ? findBook(query.trim())
    : null;

  const useKjv = !SEARCH_TRANSLATIONS.includes(translation);

  const runSearch = useCallback(async (q: string) => {
    if (!q.trim() || q.trim().length < 2) {
      setSections([]);
      setAllResults([]);
      setSearched(false);
      return;
    }
    setLoading(true);
    setSearched(true);
    try {
      const searchTrans = useKjv ? "kjv" : translation;
      const res = await searchVerses(q.trim(), searchTrans);
      setAllResults(res);
      setSections(groupResults(res, filter));
    } catch {
      setAllResults([]);
      setSections([]);
    } finally {
      setLoading(false);
    }
  }, [translation, filter, useKjv]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!query.trim()) {
      setSections([]);
      setAllResults([]);
      setSearched(false);
      setLoading(false);
      return;
    }
    debounceRef.current = setTimeout(() => runSearch(query), 600);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [query]);

  useEffect(() => {
    setSections(groupResults(allResults, filter));
  }, [filter, allResults]);

  const goToVerse = (bookId: number, bookName: string, chapter: number) => {
    Haptics.selectionAsync();
    router.push({ pathname: "/reader", params: { bookId: String(bookId), bookName, chapter: String(chapter) } });
  };

  const handleRefJump = () => {
    if (!parsedRef) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    goToVerse(parsedRef.book.id, parsedRef.book.name, parsedRef.chapter);
  };

  const totalCount = allResults.length;
  const filteredCount = sections.reduce((n, s) => n + s.data.length, 0);

  const FILTERS: Testament[] = ["All", "OT", "NT"];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* ── Header ── */}
      <View style={[styles.header, { paddingTop: topPad + 20, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Search</Text>

        <View style={[styles.inputRow, { borderColor: colors.border, backgroundColor: colors.card }]}>
          <Feather name="search" size={15} color={colors.mutedForeground} style={{ marginLeft: 12 }} />
          <TextInput
            ref={inputRef}
            value={query}
            onChangeText={setQuery}
            placeholder="Keyword, phrase, or reference…"
            placeholderTextColor={colors.mutedForeground}
            returnKeyType="search"
            onSubmitEditing={() => { if (debounceRef.current) { clearTimeout(debounceRef.current); } runSearch(query); }}
            style={[styles.input, { color: colors.foreground }]}
            autoCorrect={false}
            autoCapitalize="none"
          />
          {query.length > 0 && (
            <Pressable
              onPress={() => { setQuery(""); setSections([]); setAllResults([]); setSearched(false); inputRef.current?.focus(); }}
              hitSlop={10}
              style={{ paddingHorizontal: 12 }}
            >
              <Feather name="x" size={15} color={colors.mutedForeground} />
            </Pressable>
          )}
        </View>

        {/* Filter tabs — only when results or searching */}
        {(searched || loading) && (
          <View style={styles.filterRow}>
            {FILTERS.map((f) => (
              <Pressable
                key={f}
                onPress={() => { Haptics.selectionAsync(); setFilter(f); }}
                style={[
                  styles.filterTab,
                  {
                    borderBottomWidth: filter === f ? 2 : 0,
                    borderBottomColor: colors.foreground,
                  },
                ]}
              >
                <Text style={[
                  styles.filterText,
                  { color: filter === f ? colors.foreground : colors.mutedForeground,
                    fontFamily: filter === f ? "Inter_600SemiBold" : "Inter_400Regular" },
                ]}>
                  {f}
                  {f !== "All" && totalCount > 0 && (
                    <Text style={{ fontFamily: "Inter_400Regular" }}>
                      {" "}{BOOKS.filter(b => b.testament === f).reduce(
                        (n, b) => n + allResults.filter(v =>
                          v.book_name.toLowerCase() === b.name.toLowerCase() ||
                          (v.book_id ?? "").toLowerCase() === b.apiName.toLowerCase()
                        ).length, 0
                      )}
                    </Text>
                  )}
                </Text>
              </Pressable>
            ))}
            {totalCount > 0 && (
              <Text style={[styles.resultCount, { color: colors.mutedForeground }]}>
                {filteredCount} {filteredCount === 1 ? "verse" : "verses"}
                {useKjv && translation !== "kjv" ? "  ·  KJV" : ""}
              </Text>
            )}
          </View>
        )}
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.mutedForeground} />
          <Text style={[styles.hint, { color: colors.mutedForeground }]}>Searching scriptures…</Text>
        </View>
      ) : (
        <SectionList
          style={{ flex: 1 }}
          sections={sections}
          keyExtractor={(item, i) => `${item.book_name}-${item.chapter}-${item.verse}-${i}`}
          contentContainerStyle={{ paddingBottom: botPad }}
          stickySectionHeadersEnabled={false}
          ListHeaderComponent={
            <>
              {/* ── Reference jump card ── */}
              {parsedRef && (
                <Pressable
                  onPress={handleRefJump}
                  style={({ pressed }) => [
                    styles.jumpCard,
                    { backgroundColor: colors.card, borderColor: colors.accent, opacity: pressed ? 0.7 : 1 },
                  ]}
                >
                  <View style={[styles.jumpIcon, { backgroundColor: colors.accent + "22" }]}>
                    <Feather name="map-pin" size={14} color={colors.accent} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.jumpLabel, { color: colors.mutedForeground }]}>Jump to reference</Text>
                    <Text style={[styles.jumpRef, { color: colors.foreground }]}>
                      {parsedRef.book.name} {parsedRef.chapter}
                      {parsedRef.verse ? `:${parsedRef.verse}` : ""}
                    </Text>
                  </View>
                  <Feather name="arrow-right" size={16} color={colors.accent} />
                </Pressable>
              )}

              {/* ── Book quick-nav card ── */}
              {bookMatch && !parsedRef && (
                <Pressable
                  onPress={() => { Haptics.selectionAsync(); goToVerse(bookMatch.id, bookMatch.name, 1); }}
                  style={({ pressed }) => [
                    styles.jumpCard,
                    { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.7 : 1 },
                  ]}
                >
                  <View style={[styles.jumpIcon, { backgroundColor: colors.muted }]}>
                    <Feather name="book-open" size={14} color={colors.mutedForeground} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.jumpLabel, { color: colors.mutedForeground }]}>Open book</Text>
                    <Text style={[styles.jumpRef, { color: colors.foreground }]}>
                      {bookMatch.name}
                      <Text style={[styles.jumpSub, { color: colors.mutedForeground }]}>
                        {"  "}{bookMatch.testament}  ·  {bookMatch.chapters} chapters
                      </Text>
                    </Text>
                  </View>
                  <Feather name="arrow-right" size={16} color={colors.mutedForeground} />
                </Pressable>
              )}

              {/* ── Popular passages (idle) ── */}
              {!searched && !loading && !query.trim() && (
                <View>
                  <Text style={[styles.popularLabel, { color: colors.mutedForeground }]}>
                    POPULAR PASSAGES
                  </Text>
                  {POPULAR.map((p, i) => {
                    const book = BOOKS.find(b => b.id === p.bookId);
                    const isLast = i === POPULAR.length - 1;
                    return (
                      <React.Fragment key={`pop-${i}`}>
                        <Pressable
                          onPress={() => goToVerse(p.bookId, p.bookName, p.chapter)}
                          style={({ pressed }) => [styles.popularRow, { opacity: pressed ? 0.5 : 1 }]}
                        >
                          <View style={{ flex: 1 }}>
                            <Text style={[styles.popularRef, { color: colors.mutedForeground }]}>
                              {p.bookName} {p.chapter}:{p.verse}
                              {"  "}
                              <Text style={{ fontSize: 10 }}>{book?.testament}</Text>
                            </Text>
                            <Text style={[styles.popularText, { color: colors.foreground }]} numberOfLines={1}>
                              {p.label}
                            </Text>
                          </View>
                          <Feather name="chevron-right" size={14} color={colors.border} />
                        </Pressable>
                        {!isLast && <View style={[styles.innerRule, { backgroundColor: colors.border }]} />}
                      </React.Fragment>
                    );
                  })}
                </View>
              )}

              {/* ── No-results state ── */}
              {searched && sections.length === 0 && !loading && (
                <View style={styles.empty}>
                  <Feather name="search" size={28} color={colors.border} />
                  <Text style={[styles.emptyTitle, { color: colors.foreground }]}>No results found</Text>
                  <Text style={[styles.emptyHint, { color: colors.mutedForeground }]}>
                    Try a different word or reference{"\n"}e.g. "love", "grace", "John 3:16"
                  </Text>
                </View>
              )}
            </>
          }
          renderSectionHeader={({ section }) => (
            <View style={[styles.sectionHeader, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>{section.title}</Text>
              <View style={[
                styles.testamentBadge,
                { backgroundColor: section.testament === "NT" ? colors.accent + "22" : colors.muted }
              ]}>
                <Text style={[styles.testamentText, { color: section.testament === "NT" ? colors.accent : colors.mutedForeground }]}>
                  {section.testament}
                </Text>
              </View>
              <Text style={[styles.sectionCount, { color: colors.mutedForeground }]}>
                {section.data.length}
              </Text>
            </View>
          )}
          renderItem={({ item, index, section }) => {
            const isLast = index === section.data.length - 1;
            const book = BOOKS.find(b =>
              b.name.toLowerCase() === item.book_name.toLowerCase() ||
              b.apiName.toLowerCase() === (item.book_id ?? "").toLowerCase()
            );
            return (
              <>
                <Pressable
                  onPress={() => {
                    Haptics.selectionAsync();
                    if (book) goToVerse(book.id, book.name, item.chapter);
                  }}
                  style={({ pressed }) => [styles.resultRow, { opacity: pressed ? 0.5 : 1 }]}
                >
                  <Text style={[styles.verseRef, { color: colors.mutedForeground }]}>
                    {item.chapter}:{item.verse}
                  </Text>
                  <HighlightText
                    text={item.text.trim()}
                    query={query}
                    style={[styles.verseText, { color: colors.foreground }]}
                  />
                </Pressable>
                {!isLast && <View style={[styles.innerRule, { backgroundColor: colors.border, marginLeft: 56 }]} />}
              </>
            );
          }}
          SectionSeparatorComponent={() => (
            <View style={[styles.sectionSep, { backgroundColor: colors.border }]} />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  /* Header */
  header: { paddingHorizontal: 20, paddingBottom: 0, borderBottomWidth: StyleSheet.hairlineWidth },
  title:  { fontSize: 30, fontFamily: "Inter_700Bold", letterSpacing: -0.5, marginBottom: 14, paddingHorizontal: 4 },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 8,
    marginBottom: 2,
    height: 42,
  },
  input: { flex: 1, fontSize: 15, fontFamily: "Inter_400Regular", paddingVertical: 0, paddingHorizontal: 10 },

  /* Filter tabs */
  filterRow: { flexDirection: "row", alignItems: "center", marginTop: 10, gap: 0 },
  filterTab: { paddingHorizontal: 4, paddingBottom: 10, marginRight: 20 },
  filterText: { fontSize: 13, letterSpacing: 0.2 },
  resultCount: { marginLeft: "auto", fontSize: 12, fontFamily: "Inter_400Regular", paddingBottom: 10 },

  /* Jump / book cards */
  jumpCard: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 14,
    marginBottom: 4,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 8,
    gap: 12,
  },
  jumpIcon: { width: 32, height: 32, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  jumpLabel: { fontSize: 11, fontFamily: "Inter_400Regular", marginBottom: 2 },
  jumpRef: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  jumpSub: { fontSize: 13, fontFamily: "Inter_400Regular" },

  /* Popular passages */
  popularLabel: {
    fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1.2,
    textTransform: "uppercase", paddingHorizontal: 24, paddingTop: 24, paddingBottom: 10,
  },
  popularRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 24, paddingVertical: 13, gap: 12 },
  popularRef: { fontSize: 11, fontFamily: "Inter_500Medium", letterSpacing: 0.5, marginBottom: 3, textTransform: "uppercase" },
  popularText: { fontSize: 14, fontFamily: "Lora_400Regular_Italic" },

  /* Results */
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 8,
    gap: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  sectionTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold", flex: 1 },
  testamentBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  testamentText: { fontSize: 10, fontFamily: "Inter_600SemiBold", letterSpacing: 0.5 },
  sectionCount: { fontSize: 12, fontFamily: "Inter_400Regular" },
  sectionSep: { height: StyleSheet.hairlineWidth },

  resultRow: { flexDirection: "row", alignItems: "flex-start", paddingHorizontal: 20, paddingVertical: 12, gap: 12 },
  verseRef:  { width: 36, fontSize: 12, fontFamily: "Inter_500Medium", color: "gray", paddingTop: 2 },
  verseText: { flex: 1, fontSize: 14, fontFamily: "Lora_400Regular", lineHeight: 22 },

  innerRule: { height: StyleSheet.hairlineWidth },

  /* Empty / loading */
  center:     { flex: 1, alignItems: "center", justifyContent: "center", gap: 10 },
  hint:       { fontSize: 14, fontFamily: "Inter_400Regular" },
  empty:      { paddingTop: 60, alignItems: "center", gap: 10, paddingHorizontal: 40 },
  emptyTitle: { fontSize: 16, fontFamily: "Inter_500Medium" },
  emptyHint:  { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "center", lineHeight: 20 },
});
