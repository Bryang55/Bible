import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Platform,
  Pressable,
  SectionList,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BOOKS } from "@/constants/bible";
import {
  HIGHLIGHT_SWATCHES,
  SWATCH_DOTS,
  type Highlight,
  type HighlightColor,
  useHighlights,
} from "@/context/HighlightsContext";
import { type Bookmark, useBookmarks } from "@/context/BookmarksContext";
import { useColors } from "@/hooks/useColors";
import { fetchVerse } from "@/services/bibleApi";

// ── Segment ───────────────────────────────────────────────────────────────────
type Segment = "bookmarks" | "highlights";
type Testament = "All" | "OT" | "NT";

// ── Grouping helpers ──────────────────────────────────────────────────────────
function groupBookmarks(items: Bookmark[], filter: Testament) {
  const filtered = filter === "All" ? items : items.filter(bm => {
    const book = BOOKS.find(b => b.id === bm.bookId);
    return book?.testament === filter;
  });
  const map = new Map<number, Bookmark[]>();
  for (const bm of filtered) {
    if (!map.has(bm.bookId)) map.set(bm.bookId, []);
    map.get(bm.bookId)!.push(bm);
  }
  return Array.from(map.entries())
    .sort(([a], [b]) => a - b)
    .map(([bookId, data]) => {
      const book = BOOKS.find(b => b.id === bookId);
      return { title: book?.name ?? "Unknown", bookId, testament: book?.testament ?? "NT" as "OT" | "NT", data };
    });
}

function groupHighlights(items: Highlight[], colorFilter: HighlightColor | "all") {
  const filtered = colorFilter === "all" ? items : items.filter(h => h.color === colorFilter);
  const map = new Map<number, Highlight[]>();
  for (const h of filtered) {
    if (!map.has(h.bookId)) map.set(h.bookId, []);
    map.get(h.bookId)!.push(h);
  }
  return Array.from(map.entries())
    .sort(([a], [b]) => a - b)
    .map(([bookId, data]) => {
      const book = BOOKS.find(b => b.id === bookId);
      return { title: book?.name ?? "Unknown", bookId, testament: book?.testament ?? "NT" as "OT" | "NT", data };
    });
}

// ── Highlight row (lazy verse text) ──────────────────────────────────────────
function HighlightRow({
  item,
  onRemove,
  onPress,
}: {
  item: Highlight;
  onRemove: () => void;
  onPress: () => void;
}) {
  const colors = useColors();
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  const [verseText, setVerseText] = useState<string | null>(null);
  const dotColor = SWATCH_DOTS[item.color];
  const bgColor = isDark
    ? HIGHLIGHT_SWATCHES[item.color].dark
    : HIGHLIGHT_SWATCHES[item.color].light;
  const book = BOOKS.find(b => b.id === item.bookId);

  useEffect(() => {
    if (!book) return;
    fetchVerse(book.apiName, item.chapter, item.verse, "kjv").then(t => {
      if (t) setVerseText(t);
    });
  }, [item.bookId, item.chapter, item.verse]);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.hlRow, { backgroundColor: bgColor, opacity: pressed ? 0.75 : 1 }]}
    >
      <View style={[styles.hlBar, { backgroundColor: dotColor }]} />
      <View style={styles.hlContent}>
        <View style={styles.hlTopRow}>
          <Text style={[styles.hlRef, { color: colors.foreground }]}>
            {book?.name ?? "—"}{"  "}{item.chapter}:{item.verse}
          </Text>
          <Pressable onPress={onRemove} hitSlop={10} style={styles.removeBtn}>
            <Feather name="x" size={14} color={colors.mutedForeground} />
          </Pressable>
        </View>
        {verseText ? (
          <Text style={[styles.hlText, { color: colors.foreground }]} numberOfLines={2}>
            {verseText}
          </Text>
        ) : (
          <View style={[styles.hlTextPlaceholder, { backgroundColor: dotColor + "40" }]} />
        )}
      </View>
    </Pressable>
  );
}

// ── Bookmark row ──────────────────────────────────────────────────────────────
function BookmarkRow({
  item,
  onDelete,
  onPress,
}: {
  item: Bookmark;
  onDelete: () => void;
  onPress: () => void;
}) {
  const colors = useColors();
  const book = BOOKS.find(b => b.id === item.bookId);
  const barColor = book?.testament === "OT" ? colors.otColor : colors.ntColor;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.bmRow,
        { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.75 : 1 },
      ]}
    >
      <View style={[styles.bmBar, { backgroundColor: barColor }]} />
      <View style={styles.bmContent}>
        <View style={styles.bmTopRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.bmRef, { color: colors.foreground }]}>
              {item.bookName}{"  "}{item.chapter}:{item.verse}
            </Text>
            <Text style={[styles.bmTrans, { color: colors.mutedForeground }]}>
              {item.translation.toUpperCase()}
            </Text>
          </View>
          <Pressable onPress={onDelete} hitSlop={12} style={styles.removeBtn}>
            <Feather name="trash-2" size={15} color={colors.mutedForeground} />
          </Pressable>
        </View>
        <Text style={[styles.bmText, { color: colors.mutedForeground }]} numberOfLines={3}>
          {item.verseText}
        </Text>
        {item.note ? (
          <View style={[styles.noteRow, { borderLeftColor: colors.accent }]}>
            <Text style={[styles.noteText, { color: colors.foreground }]}>{item.note}</Text>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

// ── Section header ────────────────────────────────────────────────────────────
function SectionHeader({
  title,
  testament,
  count,
}: {
  title: string;
  testament: "OT" | "NT";
  count: number;
}) {
  const colors = useColors();
  const badgeBg = testament === "NT" ? colors.accent + "22" : colors.muted;
  const badgeFg = testament === "NT" ? colors.accent : colors.mutedForeground;
  return (
    <View style={[styles.sectionHeader, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>{title}</Text>
      <View style={[styles.testamentBadge, { backgroundColor: badgeBg }]}>
        <Text style={[styles.testamentText, { color: badgeFg }]}>{testament}</Text>
      </View>
      <Text style={[styles.sectionCount, { color: colors.mutedForeground }]}>{count}</Text>
    </View>
  );
}

// ── Color dot for filter row ──────────────────────────────────────────────────
const COLOR_KEYS: HighlightColor[] = ["yellow", "green", "blue", "pink", "purple"];
const COLOR_LABELS: Record<HighlightColor, string> = {
  yellow: "Yellow", green: "Green", blue: "Blue", pink: "Pink", purple: "Purple",
};

// ── Main screen ───────────────────────────────────────────────────────────────
export default function BookmarksScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const botPad = (Platform.OS === "web" ? 34 : insets.bottom) + 80;

  const { bookmarks, removeBookmark } = useBookmarks();
  const { highlights, removeHighlight } = useHighlights();

  const [segment, setSegment] = useState<Segment>("bookmarks");
  const [testamentFilter, setTestamentFilter] = useState<Testament>("All");
  const [colorFilter, setColorFilter] = useState<HighlightColor | "all">("all");

  // Sliding indicator for segment
  const slideAnim = useRef(new Animated.Value(0)).current;
  const segmentRef = useRef<Segment>("bookmarks");

  const switchSegment = (s: Segment) => {
    if (s === segmentRef.current) return;
    segmentRef.current = s;
    Haptics.selectionAsync();
    setSegment(s);
    Animated.spring(slideAnim, {
      toValue: s === "bookmarks" ? 0 : 1,
      useNativeDriver: Platform.OS !== "web",
      tension: 200,
      friction: 22,
    }).start();
  };

  const bmSections = groupBookmarks(bookmarks, testamentFilter);
  const hlSections = groupHighlights(highlights, colorFilter);

  const totalBm = bookmarks.length;
  const totalHl = highlights.length;

  const handleDeleteBookmark = (id: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert("Remove Bookmark", "Remove this saved verse?", [
      { text: "Cancel", style: "cancel" },
      { text: "Remove", style: "destructive", onPress: () => removeBookmark(id) },
    ]);
  };

  const handleRemoveHighlight = (bookId: number, chapter: number, verse: number) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert("Remove Highlight", "Clear this highlight?", [
      { text: "Cancel", style: "cancel" },
      { text: "Remove", style: "destructive", onPress: () => removeHighlight(bookId, chapter, verse) },
    ]);
  };

  const goToVerse = (bookId: number, bookName: string, chapter: number) => {
    Haptics.selectionAsync();
    router.push({ pathname: "/reader", params: { bookId: String(bookId), bookName, chapter: String(chapter) } });
  };

  // Segment pill width (half minus padding)
  const PILL_OFFSET = slideAnim.interpolate({ inputRange: [0, 1], outputRange: ["0%", "50%"] });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* ── Header ── */}
      <View style={[styles.header, { paddingTop: topPad + 20, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Saved</Text>

        {/* Segment selector */}
        <View style={[styles.segmentWrap, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          <Animated.View
            style={[
              styles.segmentPill,
              { backgroundColor: colors.card, borderColor: colors.border, left: PILL_OFFSET },
            ]}
          />
          <Pressable style={styles.segmentBtn} onPress={() => switchSegment("bookmarks")}>
            <Feather
              name="bookmark"
              size={13}
              color={segment === "bookmarks" ? colors.foreground : colors.mutedForeground}
            />
            <Text style={[
              styles.segmentLabel,
              { color: segment === "bookmarks" ? colors.foreground : colors.mutedForeground,
                fontFamily: segment === "bookmarks" ? "Inter_600SemiBold" : "Inter_400Regular" },
            ]}>
              {"  "}Bookmarks{totalBm > 0 ? `  ${totalBm}` : ""}
            </Text>
          </Pressable>
          <Pressable style={styles.segmentBtn} onPress={() => switchSegment("highlights")}>
            <Feather
              name="edit-2"
              size={13}
              color={segment === "highlights" ? colors.foreground : colors.mutedForeground}
            />
            <Text style={[
              styles.segmentLabel,
              { color: segment === "highlights" ? colors.foreground : colors.mutedForeground,
                fontFamily: segment === "highlights" ? "Inter_600SemiBold" : "Inter_400Regular" },
            ]}>
              {"  "}Highlights{totalHl > 0 ? `  ${totalHl}` : ""}
            </Text>
          </Pressable>
        </View>

        {/* Bookmarks: OT/NT filter */}
        {segment === "bookmarks" && (
          <View style={styles.filterRow}>
            {(["All", "OT", "NT"] as Testament[]).map(f => (
              <Pressable
                key={f}
                onPress={() => { Haptics.selectionAsync(); setTestamentFilter(f); }}
                style={[
                  styles.filterTab,
                  { borderBottomWidth: testamentFilter === f ? 2 : 0, borderBottomColor: colors.foreground },
                ]}
              >
                <Text style={[
                  styles.filterText,
                  { color: testamentFilter === f ? colors.foreground : colors.mutedForeground,
                    fontFamily: testamentFilter === f ? "Inter_600SemiBold" : "Inter_400Regular" },
                ]}>
                  {f}
                  {f !== "All" ? (
                    <Text style={{ fontFamily: "Inter_400Regular" }}>
                      {"  "}{bookmarks.filter(bm => {
                        const b = BOOKS.find(b => b.id === bm.bookId);
                        return b?.testament === f;
                      }).length}
                    </Text>
                  ) : null}
                </Text>
              </Pressable>
            ))}
          </View>
        )}

        {/* Highlights: color filter */}
        {segment === "highlights" && (
          <View style={styles.colorFilterRow}>
            <Pressable
              onPress={() => { Haptics.selectionAsync(); setColorFilter("all"); }}
              style={[
                styles.colorChip,
                {
                  backgroundColor: colorFilter === "all" ? colors.foreground : colors.muted,
                  borderColor: colorFilter === "all" ? colors.foreground : colors.border,
                },
              ]}
            >
              <Text style={[
                styles.colorChipLabel,
                { color: colorFilter === "all" ? colors.background : colors.mutedForeground },
              ]}>
                All
              </Text>
            </Pressable>
            {COLOR_KEYS.map(c => {
              const dot = SWATCH_DOTS[c];
              const active = colorFilter === c;
              return (
                <Pressable
                  key={c}
                  onPress={() => { Haptics.selectionAsync(); setColorFilter(c); }}
                  style={[
                    styles.colorChip,
                    {
                      backgroundColor: active ? dot + "30" : colors.muted,
                      borderColor: active ? dot : colors.border,
                      borderWidth: active ? 1.5 : StyleSheet.hairlineWidth,
                    },
                  ]}
                >
                  <View style={[styles.colorDot, { backgroundColor: dot }]} />
                  <Text style={[styles.colorChipLabel, { color: active ? dot : colors.mutedForeground }]}>
                    {COLOR_LABELS[c]}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}
      </View>

      {/* ── Bookmarks list ── */}
      {segment === "bookmarks" && (
        <SectionList
          style={{ flex: 1 }}
          sections={bmSections}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingBottom: botPad, paddingTop: 8 }}
          stickySectionHeadersEnabled={false}
          renderSectionHeader={({ section }) => (
            <SectionHeader title={section.title} testament={section.testament as "OT" | "NT"} count={section.data.length} />
          )}
          renderItem={({ item }) => (
            <BookmarkRow
              item={item}
              onDelete={() => handleDeleteBookmark(item.id)}
              onPress={() => goToVerse(item.bookId, item.bookName, item.chapter)}
            />
          )}
          ItemSeparatorComponent={() => (
            <View style={[styles.separator, { backgroundColor: colors.border, marginLeft: 20 }]} />
          )}
          SectionSeparatorComponent={() => (
            <View style={[styles.sectionGap, { backgroundColor: colors.border }]} />
          )}
          ListEmptyComponent={
            <EmptyState
              icon="bookmark"
              title="No bookmarks yet"
              subtitle={testamentFilter === "All"
                ? "Long-press any verse while reading to save it"
                : `No ${testamentFilter} bookmarks yet`}
              colors={colors}
            />
          }
        />
      )}

      {/* ── Highlights list ── */}
      {segment === "highlights" && (
        <SectionList
          style={{ flex: 1 }}
          sections={hlSections}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingBottom: botPad, paddingTop: 8 }}
          stickySectionHeadersEnabled={false}
          renderSectionHeader={({ section }) => (
            <SectionHeader title={section.title} testament={section.testament as "OT" | "NT"} count={section.data.length} />
          )}
          renderItem={({ item }) => {
            const book = BOOKS.find(b => b.id === item.bookId);
            return (
              <HighlightRow
                item={item}
                onRemove={() => handleRemoveHighlight(item.bookId, item.chapter, item.verse)}
                onPress={() => goToVerse(item.bookId, book?.name ?? "", item.chapter)}
              />
            );
          }}
          ItemSeparatorComponent={() => (
            <View style={[styles.separator, { backgroundColor: colors.border }]} />
          )}
          SectionSeparatorComponent={() => (
            <View style={[styles.sectionGap, { backgroundColor: colors.border }]} />
          )}
          ListEmptyComponent={
            <EmptyState
              icon="edit-2"
              title="No highlights yet"
              subtitle={colorFilter === "all"
                ? "Long-press any verse while reading to highlight it"
                : `No ${COLOR_LABELS[colorFilter as HighlightColor]} highlights yet`}
              colors={colors}
            />
          }
        />
      )}
    </View>
  );
}

function EmptyState({
  icon,
  title,
  subtitle,
  colors,
}: {
  icon: React.ComponentProps<typeof Feather>["name"];
  title: string;
  subtitle: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={styles.empty}>
      <View style={[styles.emptyIconWrap, { backgroundColor: colors.muted }]}>
        <Feather name={icon} size={28} color={colors.mutedForeground} />
      </View>
      <Text style={[styles.emptyTitle, { color: colors.foreground }]}>{title}</Text>
      <Text style={[styles.emptySubtitle, { color: colors.mutedForeground }]}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  /* Header */
  header: { paddingHorizontal: 20, paddingBottom: 0, borderBottomWidth: StyleSheet.hairlineWidth },
  title: { fontSize: 30, fontFamily: "Inter_700Bold", letterSpacing: -0.5, marginBottom: 14 },

  /* Segment */
  segmentWrap: {
    flexDirection: "row",
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 3,
    position: "relative",
    marginBottom: 2,
  },
  segmentPill: {
    position: "absolute",
    top: 3,
    bottom: 3,
    width: "50%",
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
  },
  segmentBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    zIndex: 1,
  },
  segmentLabel: { fontSize: 13 },

  /* OT/NT filter */
  filterRow: { flexDirection: "row", marginTop: 10, gap: 0 },
  filterTab: { paddingHorizontal: 4, paddingBottom: 10, marginRight: 20 },
  filterText: { fontSize: 13, letterSpacing: 0.2 },

  /* Color filter */
  colorFilterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    paddingVertical: 10,
  },
  colorChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 5,
  },
  colorDot: { width: 8, height: 8, borderRadius: 4 },
  colorChipLabel: { fontSize: 12, fontFamily: "Inter_500Medium" },

  /* Section header */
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
  separator: { height: StyleSheet.hairlineWidth },
  sectionGap: { height: StyleSheet.hairlineWidth },

  /* Bookmark row */
  bmRow: {
    flexDirection: "row",
    borderLeftWidth: 0,
    overflow: "hidden",
  },
  bmBar: { width: 3 },
  bmContent: { flex: 1, paddingHorizontal: 16, paddingVertical: 14, gap: 6 },
  bmTopRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  bmRef: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  bmTrans: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 1 },
  bmText: { fontSize: 14, fontFamily: "Lora_400Regular", lineHeight: 22 },
  noteRow: {
    borderLeftWidth: 2,
    paddingLeft: 10,
    marginTop: 2,
  },
  noteText: { fontSize: 13, fontFamily: "Inter_400Regular_Italic", lineHeight: 19 },
  removeBtn: { padding: 2 },

  /* Highlight row */
  hlRow: {
    flexDirection: "row",
    overflow: "hidden",
  },
  hlBar: { width: 3 },
  hlContent: { flex: 1, paddingHorizontal: 16, paddingVertical: 12, gap: 6 },
  hlTopRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  hlRef: { fontSize: 14, fontFamily: "Inter_600SemiBold", flex: 1 },
  hlText: { fontSize: 14, fontFamily: "Lora_400Regular", lineHeight: 22 },
  hlTextPlaceholder: { height: 14, borderRadius: 4, width: "70%" },

  /* Empty */
  empty: { alignItems: "center", paddingTop: 70, gap: 12, paddingHorizontal: 40 },
  emptyIconWrap: { width: 60, height: 60, borderRadius: 30, alignItems: "center", justifyContent: "center" },
  emptyTitle: { fontSize: 17, fontFamily: "Inter_600SemiBold" },
  emptySubtitle: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center", lineHeight: 21 },
});
