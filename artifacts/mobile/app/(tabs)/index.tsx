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

// ── Shared section header ─────────────────────────────────────────────────────
function SectionDivider({
  label,
  right,
  colors,
}: {
  label: string;
  right?: React.ReactNode;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={styles.sectionDivider}>
      <View style={[styles.sectionDividerRule, { backgroundColor: colors.border }]} />
      <View style={styles.sectionDividerRow}>
        <Text style={[styles.sectionDividerLabel, { color: colors.mutedForeground }]}>{label}</Text>
        {right}
      </View>
    </View>
  );
}

// ── Verse of the Day ──────────────────────────────────────────────────────────
function VerseOfDay({ colors }: { colors: ReturnType<typeof useColors> }) {
  const daily = getVerseOfDay();
  const [text, setText] = useState<string | null>(null);
  const isOT = testament(daily.bookId) === "OT";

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
    <>
      <SectionDivider
        label={`VERSE FOR TODAY  ·  ${formatVODDate()}`}
        colors={colors}
      />

      {/* Pull-quote block */}
      <View style={styles.vodBlock}>
        <View style={[styles.vodAccentBar, { backgroundColor: colors.accent }]} />
        <View style={styles.vodInner}>
          {text ? (
            <Text style={[styles.vodVerse, { color: colors.foreground }]}>
              {text.length > 220 ? text.slice(0, 217) + "…" : text}
            </Text>
          ) : (
            <View style={styles.vodSkeleton}>
              <View style={[styles.vodSkLine, { backgroundColor: colors.border, width: "100%" }]} />
              <View style={[styles.vodSkLine, { backgroundColor: colors.border, width: "88%" }]} />
              <View style={[styles.vodSkLine, { backgroundColor: colors.border, width: "64%" }]} />
            </View>
          )}
        </View>
      </View>

      {/* Reference + read link */}
      <View style={styles.vodFooter}>
        <Text style={[styles.vodRef, { color: colors.mutedForeground }]}>
          {daily.bookName.toUpperCase()}{"  "}{daily.chapter}:{daily.verse}
          {"   ·   "}
          <Text style={{ fontFamily: "Inter_400Regular" }}>{isOT ? "Old Testament" : "New Testament"}</Text>
        </Text>
        <Pressable
          onPress={goToChapter}
          hitSlop={10}
          style={({ pressed }) => [styles.vodReadBtn, { opacity: pressed ? 0.5 : 1 }]}
        >
          <Text style={[styles.vodReadText, { color: colors.accent }]}>Read chapter</Text>
          <Feather name="arrow-right" size={11} color={colors.accent} />
        </Pressable>
      </View>
    </>
  );
}

// ── Continue reading row ──────────────────────────────────────────────────────
function ContinueRow({ item, colors }: { item: LastRead; colors: ReturnType<typeof useColors> }) {
  const isOT = testament(item.bookId) === "OT";
  const dotColor = isOT ? colors.otColor : colors.ntColor;
  const title = getChapterTitle(item.bookId, item.chapter);

  return (
    <>
      <SectionDivider label="CONTINUE READING" colors={colors} />
      <Pressable
        onPress={() => {
          Haptics.selectionAsync();
          router.push({ pathname: "/reader", params: { bookId: String(item.bookId), bookName: item.bookName, chapter: String(item.chapter) } });
        }}
        style={({ pressed }) => [styles.continueRow, { opacity: pressed ? 0.5 : 1 }]}
      >
        <View style={[styles.continueDot, { backgroundColor: dotColor }]} />
        <View style={styles.continueMain}>
          <Text style={[styles.continueRef, { color: colors.foreground }]}>
            {item.bookName}
            <Text style={[styles.continueChNum, { color: colors.foreground }]}>{"  "}{item.chapter}</Text>
            <Text style={[styles.continueTrans, { color: colors.mutedForeground }]}>{"  ·  "}{item.translation.toUpperCase()}</Text>
          </Text>
          {title ? (
            <Text style={[styles.continueTitle, { color: colors.mutedForeground }]} numberOfLines={1}>{title}</Text>
          ) : null}
        </View>
        <Text style={[styles.continueTime, { color: colors.mutedForeground }]}>{timeAgo(item.timestamp)}</Text>
        <Feather name="chevron-right" size={14} color={colors.border} style={{ marginLeft: 6 }} />
      </Pressable>
    </>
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
        <View style={[styles.continueDot, { backgroundColor: dotColor }]} />
        <View style={styles.continueMain}>
          <Text style={[styles.histRef, { color: colors.foreground }]}>
            {item.bookName}
            <Text style={{ fontFamily: "Inter_400Regular" }}>{"  "}{item.chapter}</Text>
            <Text style={[styles.continueTrans, { color: colors.mutedForeground }]}>{"  ·  "}{item.translation.toUpperCase()}</Text>
          </Text>
          {title ? (
            <Text style={[styles.histTitle, { color: colors.mutedForeground }]} numberOfLines={1}>{title}</Text>
          ) : null}
        </View>
        <Text style={[styles.continueTime, { color: colors.mutedForeground }]}>{timeAgo(item.timestamp)}</Text>
        <Feather name="chevron-right" size={14} color={colors.border} style={{ marginLeft: 6 }} />
      </Pressable>
      {!isLast && <View style={[styles.innerRule, { backgroundColor: colors.border }]} />}
    </>
  );
}

// ── Featured passages ─────────────────────────────────────────────────────────
const FEATURED = [
  { book: "Psalms",   bookId: 19, chapter: 23, desc: "The LORD is my shepherd" },
  { book: "Isaiah",   bookId: 23, chapter: 53, desc: "The suffering servant" },
  { book: "John",     bookId: 43, chapter: 1,  desc: "The Word became flesh" },
  { book: "Romans",   bookId: 45, chapter: 8,  desc: "No condemnation in Christ" },
  { book: "Matthew",  bookId: 40, chapter: 5,  desc: "The Sermon on the Mount" },
  { book: "Genesis",  bookId: 1,  chapter: 1,  desc: "In the beginning" },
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
      contentContainerStyle={[styles.content, { paddingTop: topPad + 24, paddingBottom: botPad }]}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Title ── */}
      <View style={styles.titleRow}>
        <Text style={[styles.title, { color: colors.foreground }]}>Holy Scripture</Text>
        <Text style={[styles.translationBadge, { color: colors.mutedForeground }]}>
          {translation.toUpperCase()}
        </Text>
      </View>

      {/* ── Verse of the Day ── */}
      <VerseOfDay colors={colors} />

      {/* ── Continue reading ── */}
      {lastRead ? (
        <ContinueRow item={lastRead} colors={colors} />
      ) : (
        <>
          <SectionDivider label="GET STARTED" colors={colors} />
          <Pressable
            onPress={() => router.push("/library")}
            style={({ pressed }) => [styles.continueRow, { opacity: pressed ? 0.5 : 1 }]}
          >
            <View style={styles.continueMain}>
              <Text style={[styles.continueRef, { color: colors.foreground }]}>Browse the library</Text>
            </View>
            <Feather name="chevron-right" size={14} color={colors.border} />
          </Pressable>
        </>
      )}

      {/* ── Quick navigation ── */}
      <SectionDivider label="NAVIGATE" colors={colors} />
      <View style={styles.navRow}>
        <Pressable onPress={() => router.push("/library")} style={({ pressed }) => [styles.navBtn, { opacity: pressed ? 0.4 : 1 }]}>
          <Text style={[styles.navBtnText, { color: colors.foreground }]}>Library</Text>
        </Pressable>
        <Text style={[styles.navSep, { color: colors.border }]}>·</Text>
        <Pressable onPress={() => router.push("/(tabs)/search")} style={({ pressed }) => [styles.navBtn, { opacity: pressed ? 0.4 : 1 }]}>
          <Text style={[styles.navBtnText, { color: colors.foreground }]}>Search</Text>
        </Pressable>
        <Text style={[styles.navSep, { color: colors.border }]}>·</Text>
        <Pressable onPress={() => router.push("/(tabs)/bookmarks")} style={({ pressed }) => [styles.navBtn, { opacity: pressed ? 0.4 : 1 }]}>
          <Text style={[styles.navBtnText, { color: colors.foreground }]}>Saved</Text>
        </Pressable>
        <Text style={[styles.navSep, { color: colors.border }]}>·</Text>
        <Pressable onPress={() => router.push("/(tabs)/settings")} style={({ pressed }) => [styles.navBtn, { opacity: pressed ? 0.4 : 1 }]}>
          <Text style={[styles.navBtnText, { color: colors.foreground }]}>Settings</Text>
        </Pressable>
      </View>

      {/* ── Reading history ── */}
      {historyItems.length > 0 && (
        <>
          <SectionDivider
            label="HISTORY"
            colors={colors}
            right={
              <Pressable onPress={confirmClear} hitSlop={10}>
                <Text style={[styles.clearBtn, { color: colors.mutedForeground }]}>Clear</Text>
              </Pressable>
            }
          />
          {historyItems.map((item, i) => (
            <HistoryRow
              key={`${item.bookId}-${item.chapter}-${i}`}
              item={item}
              colors={colors}
              isLast={i === historyItems.length - 1}
            />
          ))}
        </>
      )}

      {/* ── Featured passages ── */}
      <SectionDivider label="PASSAGES" colors={colors} />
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
              <View style={[styles.passageDot, { backgroundColor: dotColor }]} />
              <Text style={[styles.passageRef, { color: colors.foreground }]}>
                {item.book}{" "}{item.chapter}
              </Text>
              <Text style={[styles.passageDash, { color: colors.border }]}>—</Text>
              <Text style={[styles.passageDesc, { color: colors.mutedForeground }]} numberOfLines={1}>
                {item.desc}
              </Text>
              <Feather name="chevron-right" size={13} color={colors.border} style={{ marginLeft: "auto" }} />
            </Pressable>
            {!isLast && <View style={[styles.innerRule, { backgroundColor: colors.border }]} />}
          </React.Fragment>
        );
      })}

      {/* ── Bottom rule ── */}
      <View style={[styles.bottomRule, { backgroundColor: colors.border }]} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 22 },

  // ── Title ──
  titleRow: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  title: { fontSize: 26, fontFamily: "Lora_700Bold", letterSpacing: 0.1 },
  translationBadge: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1.5 },

  // ── Section divider ──
  sectionDivider: { marginTop: 20, marginBottom: 0 },
  sectionDividerRule: { height: StyleSheet.hairlineWidth, marginBottom: 10 },
  sectionDividerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionDividerLabel: { fontSize: 10, fontFamily: "Inter_600SemiBold", letterSpacing: 1.8 },
  clearBtn: { fontSize: 11, fontFamily: "Inter_400Regular" },

  // ── Verse of the Day ──
  vodBlock: { flexDirection: "row", marginBottom: 10 },
  vodAccentBar: { width: 3, borderRadius: 2, marginRight: 14, marginTop: 2 },
  vodInner: { flex: 1 },
  vodVerse: { fontSize: 17, fontFamily: "Lora_400Regular_Italic", lineHeight: 29 },
  vodSkeleton: { gap: 10, paddingVertical: 2 },
  vodSkLine: { height: 15, borderRadius: 4 },
  vodFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
    paddingLeft: 17,
  },
  vodRef: { fontSize: 10, fontFamily: "Inter_600SemiBold", letterSpacing: 0.8, flex: 1 },
  vodReadBtn: { flexDirection: "row", alignItems: "center", gap: 4 },
  vodReadText: { fontSize: 11, fontFamily: "Inter_500Medium" },

  // ── Continue row ──
  continueRow: { flexDirection: "row", alignItems: "center", paddingVertical: 12, gap: 10 },
  continueDot: { width: 7, height: 7, borderRadius: 3.5, marginTop: 2 },
  continueMain: { flex: 1, gap: 3 },
  continueRef: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  continueChNum: { fontFamily: "Inter_400Regular" },
  continueTrans: { fontSize: 13, fontFamily: "Inter_400Regular" },
  continueTitle: { fontSize: 13, fontFamily: "Lora_400Regular_Italic" },
  continueTime: { fontSize: 11, fontFamily: "Inter_400Regular" },

  // ── Quick nav ──
  navRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    gap: 0,
  },
  navBtn: { paddingHorizontal: 10, paddingVertical: 4 },
  navBtnText: { fontSize: 13, fontFamily: "Inter_400Regular" },
  navSep: { fontSize: 16, lineHeight: 20 },

  // ── History ──
  histRow: { flexDirection: "row", alignItems: "center", paddingVertical: 11, gap: 10 },
  histRef: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  histTitle: { fontSize: 12, fontFamily: "Lora_400Regular_Italic" },

  // ── Passages ──
  passageRow: { flexDirection: "row", alignItems: "center", paddingVertical: 11, gap: 0 },
  passageDot: { width: 7, height: 7, borderRadius: 3.5, marginRight: 12 },
  passageRef: { fontSize: 14, fontFamily: "Inter_500Medium", minWidth: 86 },
  passageDash: { fontSize: 13, paddingHorizontal: 8 },
  passageDesc: { fontSize: 13, fontFamily: "Inter_400Regular", flex: 1 },

  innerRule: { height: StyleSheet.hairlineWidth, marginLeft: 19 },
  bottomRule: { height: StyleSheet.hairlineWidth, marginTop: 28 },
});
