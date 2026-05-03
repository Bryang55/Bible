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

// ── Key Passages by Theme ─────────────────────────────────────────────────────
type FeatherName = React.ComponentProps<typeof Feather>["name"];

interface KeyPassage {
  bookId: number;
  bookName: string;
  chapter: number;
  verse: number;
  ref: string;
  desc: string;
}

interface ThemeGroup {
  theme: string;
  icon: FeatherName;
  passages: KeyPassage[];
}

const KEY_PASSAGES: ThemeGroup[] = [
  {
    theme: "Faith",
    icon: "anchor",
    passages: [
      { bookId: 58, bookName: "Hebrews",        chapter: 11, verse: 1,  ref: "Heb 11:1",      desc: "The substance of things hoped for" },
      { bookId: 45, bookName: "Romans",          chapter: 10, verse: 17, ref: "Rom 10:17",     desc: "Faith comes by hearing the word" },
      { bookId: 48, bookName: "Galatians",       chapter: 2,  verse: 20, ref: "Gal 2:20",      desc: "I live by faith in the Son of God" },
      { bookId: 40, bookName: "Matthew",         chapter: 17, verse: 20, ref: "Matt 17:20",    desc: "Faith as a grain of mustard seed" },
      { bookId: 62, bookName: "1 John",          chapter: 5,  verse: 4,  ref: "1 Jn 5:4",      desc: "This is the victory over the world" },
    ],
  },
  {
    theme: "Hope",
    icon: "sunrise",
    passages: [
      { bookId: 24, bookName: "Jeremiah",        chapter: 29, verse: 11, ref: "Jer 29:11",     desc: "Plans to prosper you and give you hope" },
      { bookId: 45, bookName: "Romans",          chapter: 8,  verse: 28, ref: "Rom 8:28",      desc: "All things work together for good" },
      { bookId: 45, bookName: "Romans",          chapter: 15, verse: 13, ref: "Rom 15:13",     desc: "God of hope fill you with joy and peace" },
      { bookId: 19, bookName: "Psalms",          chapter: 27, verse: 14, ref: "Ps 27:14",      desc: "Wait on the LORD: be of good courage" },
      { bookId: 66, bookName: "Revelation",      chapter: 21, verse: 4,  ref: "Rev 21:4",      desc: "God shall wipe away all tears" },
    ],
  },
  {
    theme: "Love",
    icon: "heart",
    passages: [
      { bookId: 43, bookName: "John",            chapter: 3,  verse: 16, ref: "Jn 3:16",       desc: "God so loved the world" },
      { bookId: 46, bookName: "1 Corinthians",   chapter: 13, verse: 4,  ref: "1 Cor 13:4",    desc: "Charity suffereth long, and is kind" },
      { bookId: 62, bookName: "1 John",          chapter: 4,  verse: 8,  ref: "1 Jn 4:8",      desc: "God is love" },
      { bookId: 43, bookName: "John",            chapter: 15, verse: 13, ref: "Jn 15:13",      desc: "Greater love hath no man than this" },
      { bookId: 45, bookName: "Romans",          chapter: 8,  verse: 38, ref: "Rom 8:38",      desc: "Nothing shall separate us from God's love" },
    ],
  },
  {
    theme: "Salvation",
    icon: "shield",
    passages: [
      { bookId: 43, bookName: "John",            chapter: 14, verse: 6,  ref: "Jn 14:6",       desc: "I am the way, the truth, and the life" },
      { bookId: 49, bookName: "Ephesians",       chapter: 2,  verse: 8,  ref: "Eph 2:8",       desc: "By grace are ye saved through faith" },
      { bookId: 45, bookName: "Romans",          chapter: 10, verse: 9,  ref: "Rom 10:9",      desc: "Confess with thy mouth the Lord Jesus" },
      { bookId: 44, bookName: "Acts",            chapter: 4,  verse: 12, ref: "Acts 4:12",     desc: "None other name whereby we must be saved" },
      { bookId: 43, bookName: "John",            chapter: 3,  verse: 36, ref: "Jn 3:36",       desc: "He that believeth on the Son hath life" },
    ],
  },
  {
    theme: "Peace",
    icon: "wind",
    passages: [
      { bookId: 50, bookName: "Philippians",     chapter: 4,  verse: 7,  ref: "Phil 4:7",      desc: "Peace which passeth all understanding" },
      { bookId: 43, bookName: "John",            chapter: 14, verse: 27, ref: "Jn 14:27",      desc: "Peace I leave with you" },
      { bookId: 23, bookName: "Isaiah",          chapter: 26, verse: 3,  ref: "Isa 26:3",      desc: "Thou wilt keep him in perfect peace" },
      { bookId: 50, bookName: "Philippians",     chapter: 4,  verse: 6,  ref: "Phil 4:6",      desc: "Be anxious for nothing; pray in everything" },
      { bookId: 19, bookName: "Psalms",          chapter: 23, verse: 1,  ref: "Ps 23:1",       desc: "The LORD is my shepherd" },
    ],
  },
  {
    theme: "Strength",
    icon: "zap",
    passages: [
      { bookId: 50, bookName: "Philippians",     chapter: 4,  verse: 13, ref: "Phil 4:13",     desc: "I can do all things through Christ" },
      { bookId: 23, bookName: "Isaiah",          chapter: 40, verse: 31, ref: "Isa 40:31",     desc: "Mount up with wings as eagles" },
      { bookId: 19, bookName: "Psalms",          chapter: 46, verse: 1,  ref: "Ps 46:1",       desc: "God is our refuge and strength" },
      { bookId: 55, bookName: "2 Timothy",       chapter: 1,  verse: 7,  ref: "2 Tim 1:7",     desc: "God hath not given us the spirit of fear" },
      { bookId: 5,  bookName: "Deuteronomy",     chapter: 31, verse: 6,  ref: "Deut 31:6",     desc: "Be strong and of good courage" },
    ],
  },
  {
    theme: "Wisdom",
    icon: "eye",
    passages: [
      { bookId: 20, bookName: "Proverbs",        chapter: 3,  verse: 5,  ref: "Prov 3:5",      desc: "Trust in the LORD with all thine heart" },
      { bookId: 59, bookName: "James",           chapter: 1,  verse: 5,  ref: "Jas 1:5",       desc: "If any lack wisdom, let him ask of God" },
      { bookId: 20, bookName: "Proverbs",        chapter: 9,  verse: 10, ref: "Prov 9:10",     desc: "The fear of the LORD is the beginning" },
      { bookId: 20, bookName: "Proverbs",        chapter: 4,  verse: 7,  ref: "Prov 4:7",      desc: "Wisdom is the principal thing" },
      { bookId: 21, bookName: "Ecclesiastes",    chapter: 12, verse: 13, ref: "Eccl 12:13",    desc: "Fear God and keep his commandments" },
    ],
  },
  {
    theme: "Prayer",
    icon: "message-circle",
    passages: [
      { bookId: 40, bookName: "Matthew",         chapter: 6,  verse: 9,  ref: "Matt 6:9",      desc: "The Lord's Prayer" },
      { bookId: 52, bookName: "1 Thessalonians", chapter: 5,  verse: 17, ref: "1 Thess 5:17",  desc: "Pray without ceasing" },
      { bookId: 40, bookName: "Matthew",         chapter: 7,  verse: 7,  ref: "Matt 7:7",      desc: "Ask, and it shall be given you" },
      { bookId: 62, bookName: "1 John",          chapter: 5,  verse: 14, ref: "1 Jn 5:14",     desc: "If we ask according to his will" },
      { bookId: 19, bookName: "Psalms",          chapter: 51, verse: 10, ref: "Ps 51:10",      desc: "Create in me a clean heart, O God" },
    ],
  },
  {
    theme: "Comfort",
    icon: "sun",
    passages: [
      { bookId: 40, bookName: "Matthew",         chapter: 11, verse: 28, ref: "Matt 11:28",    desc: "Come unto me, all ye that labour" },
      { bookId: 19, bookName: "Psalms",          chapter: 34, verse: 18, ref: "Ps 34:18",      desc: "The LORD is nigh unto the broken heart" },
      { bookId: 47, bookName: "2 Corinthians",   chapter: 1,  verse: 3,  ref: "2 Cor 1:3",     desc: "God of all comfort in our tribulation" },
      { bookId: 19, bookName: "Psalms",          chapter: 121,verse: 2,  ref: "Ps 121:2",      desc: "My help cometh from the LORD" },
      { bookId: 45, bookName: "Romans",          chapter: 8,  verse: 26, ref: "Rom 8:26",      desc: "The Spirit maketh intercession for us" },
    ],
  },
];

function KeyPassages({ colors }: { colors: ReturnType<typeof useColors> }) {
  const [selectedTheme, setSelectedTheme] = useState(KEY_PASSAGES[0].theme);
  const current = KEY_PASSAGES.find(t => t.theme === selectedTheme)!;

  const goToPassage = (p: KeyPassage) => {
    Haptics.selectionAsync();
    router.push({
      pathname: "/reader",
      params: {
        bookId: String(p.bookId),
        bookName: p.bookName,
        chapter: String(p.chapter),
        backLabel: "Key Passages",
      },
    });
  };

  return (
    <>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.themePillsRow}
        contentContainerStyle={styles.themePillsContent}
      >
        {KEY_PASSAGES.map(t => {
          const isActive = t.theme === selectedTheme;
          return (
            <Pressable
              key={t.theme}
              onPress={() => { Haptics.selectionAsync(); setSelectedTheme(t.theme); }}
              style={({ pressed }) => [
                styles.themePill,
                {
                  backgroundColor: isActive ? colors.foreground : colors.muted,
                  borderColor: isActive ? colors.foreground : colors.border,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <Feather name={t.icon} size={11} color={isActive ? colors.background : colors.mutedForeground} />
              <Text style={[
                styles.themePillText,
                {
                  color: isActive ? colors.background : colors.mutedForeground,
                  fontFamily: isActive ? "Inter_600SemiBold" : "Inter_400Regular",
                },
              ]}>
                {t.theme}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {current.passages.map((p, i) => {
        const isOT = testament(p.bookId) === "OT";
        const dotColor = isOT ? colors.otColor : colors.ntColor;
        const isLast = i === current.passages.length - 1;
        return (
          <React.Fragment key={`${p.bookId}-${p.chapter}-${p.verse}`}>
            <Pressable
              onPress={() => goToPassage(p)}
              style={({ pressed }) => [styles.passageRow, { opacity: pressed ? 0.5 : 1 }]}
            >
              <View style={[styles.passageDot, { backgroundColor: dotColor }]} />
              <Text style={[styles.passageRef, { color: colors.foreground }]}>{p.ref}</Text>
              <Text style={[styles.passageDash, { color: colors.border }]}>—</Text>
              <Text style={[styles.passageDesc, { color: colors.mutedForeground }]} numberOfLines={1}>
                {p.desc}
              </Text>
              <Feather name="chevron-right" size={13} color={colors.border} style={{ marginLeft: "auto" }} />
            </Pressable>
            {!isLast && <View style={[styles.innerRule, { backgroundColor: colors.border }]} />}
          </React.Fragment>
        );
      })}
    </>
  );
}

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

      {/* ── Key Passages ── */}
      <SectionDivider label="KEY PASSAGES" colors={colors} />
      <KeyPassages colors={colors} />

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

  // ── Theme pills ──
  themePillsRow: { marginBottom: 14 },
  themePillsContent: {
    paddingRight: 8,
    gap: 7,
    flexDirection: "row",
    alignItems: "center",
  },
  themePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
  },
  themePillText: { fontSize: 12 },
});
