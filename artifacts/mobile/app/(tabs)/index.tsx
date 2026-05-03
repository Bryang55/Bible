import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BOOKS } from "@/constants/bible";
import { getChapterTitle } from "@/constants/chapterTitles";
import { getVerseOfDay, formatVODDate } from "@/constants/verseOfDay";
import { useBible, type LastRead } from "@/context/BibleContext";
import { useColors } from "@/hooks/useColors";
import { fetchVerse } from "@/services/bibleApi";

// ── Helpers ───────────────────────────────────────────────────────────────────
function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins  = Math.floor(diff / 60_000);
  const hours = Math.floor(diff / 3_600_000);
  const days  = Math.floor(diff / 86_400_000);
  if (mins  < 1)  return "just now";
  if (mins  < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days  === 1) return "yesterday";
  if (days  < 7)  return `${days}d ago`;
  return new Date(ts).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function testament(bookId: number): "OT" | "NT" {
  return BOOKS.find(b => b.id === bookId)?.testament ?? "NT";
}

// ── Verse of the Day card ─────────────────────────────────────────────────────
function VerseOfDayCard({ colors }: { colors: ReturnType<typeof useColors> }) {
  const daily = getVerseOfDay();
  const [text, setText] = useState<string | null>(null);
  const isOT = testament(daily.bookId) === "OT";
  const dotColor = isOT ? colors.otColor : colors.ntColor;

  useEffect(() => {
    fetchVerse(daily.apiName, daily.chapter, daily.verse, "kjv").then(t => {
      if (t) setText(t);
    });
  }, []);

  const goToChapter = () => {
    Haptics.selectionAsync();
    router.push({
      pathname: "/reader",
      params: { bookId: String(daily.bookId), bookName: daily.bookName, chapter: String(daily.chapter) },
    });
  };

  return (
    <View style={[styles.vodCard, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
      {/* Top row: date + testament badge */}
      <View style={styles.vodTopRow}>
        <Text style={[styles.vodDate, { color: colors.mutedForeground }]}>{formatVODDate()}</Text>
        <View style={[styles.vodBadge, { backgroundColor: dotColor + "22" }]}>
          <View style={[styles.vodDot, { backgroundColor: dotColor }]} />
          <Text style={[styles.vodBadgeText, { color: dotColor }]}>{isOT ? "OT" : "NT"}</Text>
        </View>
      </View>

      {/* Verse text or skeleton */}
      {text ? (
        <Text style={[styles.vodVerse, { color: colors.foreground }]}>
          {text.length > 200 ? text.slice(0, 197) + "…" : text}
        </Text>
      ) : (
        <View style={styles.vodSkeleton}>
          <View style={[styles.vodSkLine, { backgroundColor: colors.border, width: "100%" }]} />
          <View style={[styles.vodSkLine, { backgroundColor: colors.border, width: "90%" }]} />
          <View style={[styles.vodSkLine, { backgroundColor: colors.border, width: "70%" }]} />
        </View>
      )}

      {/* Bottom row: reference + read link */}
      <View style={styles.vodBottomRow}>
        <Text style={[styles.vodRef, { color: colors.mutedForeground }]}>
          {daily.bookName.toUpperCase()}{"  "}{daily.chapter}:{daily.verse}
        </Text>
        <Pressable
          onPress={goToChapter}
          style={({ pressed }) => [{ opacity: pressed ? 0.5 : 1 }, styles.vodReadRow]}
          hitSlop={8}
        >
          <Text style={[styles.vodReadText, { color: colors.accent }]}>Read chapter</Text>
          <Feather name="arrow-right" size={12} color={colors.accent} />
        </Pressable>
      </View>
    </View>
  );
}

// ── Continue card ─────────────────────────────────────────────────────────────
function ContinueCard({ item, colors }: { item: LastRead; colors: ReturnType<typeof useColors> }) {
  const isOT = testament(item.bookId) === "OT";
  const barColor = isOT ? colors.otColor : colors.ntColor;
  const title = getChapterTitle(item.bookId, item.chapter);

  return (
    <Pressable
      onPress={() => {
        Haptics.selectionAsync();
        router.push({ pathname: "/reader", params: { bookId: String(item.bookId), bookName: item.bookName, chapter: String(item.chapter) } });
      }}
      style={({ pressed }) => [styles.continueCard, { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.75 : 1 }]}
    >
      <View style={[styles.continueBar, { backgroundColor: barColor }]} />
      <View style={styles.continueBody}>
        <View style={styles.continueMeta}>
          <Text style={[styles.continueSuper, { color: colors.mutedForeground }]}>CONTINUE READING</Text>
          <View style={[styles.testamentPill, { backgroundColor: isOT ? colors.otColor + "22" : colors.ntColor + "22" }]}>
            <Text style={[styles.testamentPillText, { color: isOT ? colors.otColor : colors.ntColor }]}>
              {isOT ? "OT" : "NT"}
            </Text>
          </View>
        </View>
        <Text style={[styles.continueBook, { color: colors.foreground }]}>
          {item.bookName}{"  "}
          <Text style={[styles.continueChapter, { color: colors.foreground }]}>{item.chapter}</Text>
        </Text>
        {title ? (
          <Text style={[styles.continueTitle, { color: colors.mutedForeground }]} numberOfLines={1}>{title}</Text>
        ) : null}
        <Text style={[styles.continueSub, { color: colors.mutedForeground }]}>
          {timeAgo(item.timestamp)}{"  ·  "}{item.translation.toUpperCase()}
        </Text>
      </View>
      <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
    </Pressable>
  );
}

// ── History row ───────────────────────────────────────────────────────────────
function HistoryRow({ item, colors, isLast }: { item: LastRead; colors: ReturnType<typeof useColors>; isLast: boolean }) {
  const isOT = testament(item.bookId) === "OT";
  const dotColor = isOT ? colors.otColor : colors.ntColor;
  const title = getChapterTitle(item.bookId, item.chapter);

  return (
    <>
      <Pressable
        onPress={() => {
          Haptics.selectionAsync();
          router.push({ pathname: "/reader", params: { bookId: String(item.bookId), bookName: item.bookName, chapter: String(item.chapter) } });
        }}
        style={({ pressed }) => [styles.histRow, { opacity: pressed ? 0.5 : 1 }]}
      >
        <View style={[styles.histDot, { backgroundColor: dotColor }]} />
        <View style={styles.histMain}>
          <Text style={[styles.histRef, { color: colors.foreground }]}>
            {item.bookName}{"  "}<Text style={{ fontFamily: "Inter_400Regular" }}>{item.chapter}</Text>
          </Text>
          {title ? (
            <Text style={[styles.histTitle, { color: colors.mutedForeground }]} numberOfLines={1}>{title}</Text>
          ) : null}
        </View>
        <View style={styles.histRight}>
          <Text style={[styles.histTime, { color: colors.mutedForeground }]}>{timeAgo(item.timestamp)}</Text>
          <Text style={[styles.histTrans, { color: colors.mutedForeground }]}>{item.translation.toUpperCase()}</Text>
        </View>
        <Feather name="chevron-right" size={13} color={colors.border} style={{ marginLeft: 6 }} />
      </Pressable>
      {!isLast && <View style={[styles.innerRule, { backgroundColor: colors.border }]} />}
    </>
  );
}

// ── Featured passages ─────────────────────────────────────────────────────────
const FEATURED = [
  { book: "Psalms",    bookId: 19, chapter: 23, desc: "The LORD is my shepherd" },
  { book: "Isaiah",    bookId: 23, chapter: 53, desc: "The suffering servant" },
  { book: "John",      bookId: 43, chapter: 1,  desc: "The Word became flesh" },
  { book: "Romans",    bookId: 45, chapter: 8,  desc: "No condemnation in Christ" },
  { book: "Matthew",   bookId: 40, chapter: 5,  desc: "The Sermon on the Mount" },
  { book: "Genesis",   bookId: 1,  chapter: 1,  desc: "In the beginning" },
];

// ── Screen ────────────────────────────────────────────────────────────────────
export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { lastRead, recentlyRead, translation, clearHistory } = useBible();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const botPad = (Platform.OS === "web" ? 34 : insets.bottom) + 80;

  const go = (bookId: number, bookName: string, chapter: number) => {
    Haptics.selectionAsync();
    router.push({ pathname: "/reader", params: { bookId: String(bookId), bookName, chapter: String(chapter) } });
  };

  const confirmClear = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert("Clear History", "Remove all reading history?", [
      { text: "Cancel", style: "cancel" },
      { text: "Clear", style: "destructive", onPress: clearHistory },
    ]);
  };

  const historyItems = recentlyRead.slice(lastRead ? 1 : 0, 6);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.content, { paddingTop: topPad + 20, paddingBottom: botPad }]}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Title row ── */}
      <View style={styles.heroRow}>
        <Text style={[styles.heroTitle, { color: colors.foreground }]}>Holy Scripture</Text>
        <Text style={[styles.translationLabel, { color: colors.mutedForeground }]}>
          {translation.toUpperCase()}
        </Text>
      </View>

      {/* ── Verse of the Day ── */}
      <VerseOfDayCard colors={colors} />

      <View style={[styles.rule, { backgroundColor: colors.border }]} />

      {/* ── Continue reading / Get started ── */}
      {lastRead ? (
        <ContinueCard item={lastRead} colors={colors} />
      ) : (
        <Pressable
          onPress={() => router.push("/library")}
          style={({ pressed }) => [styles.getStartedRow, { opacity: pressed ? 0.5 : 1 }]}
        >
          <View style={{ flex: 1 }}>
            <Text style={[styles.continueSuper, { color: colors.mutedForeground }]}>GET STARTED</Text>
            <Text style={[styles.continueBook, { color: colors.foreground }]}>Browse the library</Text>
          </View>
          <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
        </Pressable>
      )}

      <View style={[styles.rule, { backgroundColor: colors.border }]} />

      {/* ── Quick actions ── */}
      <View style={styles.quickRow}>
        <Pressable onPress={() => router.push("/library")} style={({ pressed }) => [styles.quickItem, { opacity: pressed ? 0.5 : 1 }]}>
          <Feather name="book" size={16} color={colors.mutedForeground} />
          <Text style={[styles.quickText, { color: colors.foreground }]}>Library</Text>
        </Pressable>
        <View style={[styles.quickDivider, { backgroundColor: colors.border }]} />
        <Pressable onPress={() => router.push("/(tabs)/search")} style={({ pressed }) => [styles.quickItem, { opacity: pressed ? 0.5 : 1 }]}>
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <Text style={[styles.quickText, { color: colors.foreground }]}>Search</Text>
        </Pressable>
        <View style={[styles.quickDivider, { backgroundColor: colors.border }]} />
        <Pressable onPress={() => router.push("/(tabs)/bookmarks")} style={({ pressed }) => [styles.quickItem, { opacity: pressed ? 0.5 : 1 }]}>
          <Feather name="bookmark" size={16} color={colors.mutedForeground} />
          <Text style={[styles.quickText, { color: colors.foreground }]}>Saved</Text>
        </Pressable>
      </View>

      <View style={[styles.rule, { backgroundColor: colors.border }]} />

      {/* ── Reading history ── */}
      {historyItems.length > 0 && (
        <>
          <View style={styles.sectionRow}>
            <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>HISTORY</Text>
            <Pressable onPress={confirmClear} hitSlop={10}>
              <Text style={[styles.clearBtn, { color: colors.mutedForeground }]}>Clear</Text>
            </Pressable>
          </View>
          <View style={[styles.histCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {historyItems.map((item, i) => (
              <HistoryRow
                key={`${item.bookId}-${item.chapter}-${i}`}
                item={item}
                colors={colors}
                isLast={i === historyItems.length - 1}
              />
            ))}
          </View>
          <View style={[styles.rule, { backgroundColor: colors.border }]} />
        </>
      )}

      {/* ── Featured passages ── */}
      <Text style={[styles.sectionLabel, { color: colors.mutedForeground, paddingTop: 14, paddingBottom: 2 }]}>
        PASSAGES
      </Text>
      {FEATURED.map((item, i) => {
        const isOT = testament(item.bookId) === "OT";
        const dotColor = isOT ? colors.otColor : colors.ntColor;
        const isLast = i === FEATURED.length - 1;
        return (
          <React.Fragment key={i}>
            <Pressable
              onPress={() => go(item.bookId, item.book, item.chapter)}
              style={({ pressed }) => [styles.passageRow, { opacity: pressed ? 0.5 : 1 }]}
            >
              <View style={[styles.histDot, { backgroundColor: dotColor }]} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.passageRef, { color: colors.foreground }]}>
                  {item.book} {item.chapter}
                </Text>
                <Text style={[styles.passageDesc, { color: colors.mutedForeground }]}>{item.desc}</Text>
              </View>
              <Feather name="chevron-right" size={13} color={colors.border} />
            </Pressable>
            {!isLast && <View style={[styles.innerRule, { backgroundColor: colors.border }]} />}
          </React.Fragment>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 24 },

  heroRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 16,
  },
  heroTitle: { fontSize: 30, fontFamily: "Inter_700Bold", letterSpacing: -0.5 },
  translationLabel: { fontSize: 13, fontFamily: "Inter_400Regular", letterSpacing: 1 },

  rule: { height: StyleSheet.hairlineWidth },

  // ── Verse of the Day ──
  vodCard: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    gap: 12,
  },
  vodTopRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  vodDate: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1.4 },
  vodBadge: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 6 },
  vodDot: { width: 6, height: 6, borderRadius: 3 },
  vodBadgeText: { fontSize: 10, fontFamily: "Inter_600SemiBold", letterSpacing: 0.5 },
  vodVerse: { fontSize: 16, fontFamily: "Lora_400Regular_Italic", lineHeight: 26 },
  vodSkeleton: { gap: 8, paddingVertical: 4 },
  vodSkLine: { height: 14, borderRadius: 7 },
  vodBottomRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  vodRef: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1 },
  vodReadRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  vodReadText: { fontSize: 12, fontFamily: "Inter_500Medium" },

  // ── Continue card ──
  continueCard: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    overflow: "hidden",
    marginVertical: 14,
    paddingRight: 16,
  },
  continueBar: { width: 4, alignSelf: "stretch" },
  continueBody: { flex: 1, paddingVertical: 14, paddingHorizontal: 16, gap: 3 },
  continueMeta: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 2 },
  continueSuper: { fontSize: 10, fontFamily: "Inter_600SemiBold", letterSpacing: 1.2 },
  testamentPill: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  testamentPillText: { fontSize: 10, fontFamily: "Inter_600SemiBold", letterSpacing: 0.5 },
  continueBook: { fontSize: 20, fontFamily: "Inter_700Bold", letterSpacing: -0.3 },
  continueChapter: { fontSize: 20, fontFamily: "Inter_400Regular" },
  continueTitle: { fontSize: 13, fontFamily: "Lora_400Regular_Italic" },
  continueSub: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 4 },

  // ── Get started ──
  getStartedRow: { flexDirection: "row", alignItems: "center", paddingVertical: 18 },

  // ── Quick actions ──
  quickRow: { flexDirection: "row", alignItems: "center", paddingVertical: 14 },
  quickItem: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7, paddingVertical: 4 },
  quickDivider: { width: StyleSheet.hairlineWidth, height: 20 },
  quickText: { fontSize: 14, fontFamily: "Inter_400Regular" },

  // ── Section labels ──
  sectionRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: 18, paddingBottom: 10 },
  sectionLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1.2 },
  clearBtn: { fontSize: 12, fontFamily: "Inter_400Regular" },

  // ── History ──
  histCard: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 12, overflow: "hidden", marginBottom: 16 },
  histRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12, gap: 12 },
  histDot: { width: 8, height: 8, borderRadius: 4 },
  histMain: { flex: 1, gap: 2 },
  histRef: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  histTitle: { fontSize: 12, fontFamily: "Lora_400Regular_Italic" },
  histRight: { alignItems: "flex-end", gap: 2 },
  histTime: { fontSize: 11, fontFamily: "Inter_400Regular" },
  histTrans: { fontSize: 10, fontFamily: "Inter_500Medium", letterSpacing: 0.5 },

  // ── Passages ──
  passageRow: { flexDirection: "row", alignItems: "center", paddingVertical: 13, gap: 12 },
  passageRef: { fontSize: 15, fontFamily: "Inter_500Medium", marginBottom: 2 },
  passageDesc: { fontSize: 12, fontFamily: "Inter_400Regular" },

  innerRule: { height: StyleSheet.hairlineWidth, marginLeft: 32 },
});
