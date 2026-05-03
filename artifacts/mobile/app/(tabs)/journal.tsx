import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BOOKS } from "@/constants/bible";
import { type JournalEntry, useJournal } from "@/context/JournalContext";
import { useColors } from "@/hooks/useColors";

function formatDateLong(ts: number) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(ts));
}

function formatDateShort(ts: number) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(ts));
}

function EntryCard({ entry, onPress }: { entry: JournalEntry; onPress: () => void }) {
  const colors = useColors();

  const displayTitle = entry.title.trim()
    ? entry.title.trim()
    : entry.body.trim().split("\n")[0]?.substring(0, 60) || "Untitled";

  const bodyPreview = entry.title.trim()
    ? entry.body.trim().substring(0, 140)
    : entry.body.trim().split("\n").slice(1).join(" ").substring(0, 140);

  // Resolve bookId from stored data or from bookName lookup
  const resolvedBookId = entry.bookId ?? BOOKS.find(b => b.name === entry.bookName)?.id;
  const canNavigateVerse = !!entry.bookName && !!entry.chapter && !!resolvedBookId;

  const handleVerseChipPress = () => {
    if (!canNavigateVerse) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push({
      pathname: "/reader",
      params: {
        bookId: String(resolvedBookId),
        bookName: entry.bookName,
        chapter: String(entry.chapter),
        backLabel: "Journal",
      },
    });
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.75 : 1 },
      ]}
    >
      <View style={styles.cardTop}>
        <Text style={[styles.cardDate, { color: colors.mutedForeground }]}>
          {formatDateShort(entry.updatedAt)}
        </Text>
        {!!entry.verseRef && (
          <Pressable
            onPress={e => { e.stopPropagation?.(); handleVerseChipPress(); }}
            disabled={!canNavigateVerse}
            style={({ pressed }) => [
              styles.verseBadge,
              {
                backgroundColor: colors.accent + "20",
                borderColor: canNavigateVerse
                  ? (pressed ? colors.accent + "80" : colors.accent + "40")
                  : colors.accent + "40",
              },
            ]}
            hitSlop={6}
          >
            <Feather
              name={canNavigateVerse ? "external-link" : "bookmark"}
              size={9}
              color={colors.accent}
            />
            <Text style={[styles.verseBadgeText, { color: colors.accent }]}>
              {entry.verseRef}
            </Text>
          </Pressable>
        )}
      </View>

      <Text style={[styles.cardTitle, { color: colors.foreground }]} numberOfLines={1}>
        {displayTitle}
      </Text>

      {!!bodyPreview && (
        <Text style={[styles.cardBody, { color: colors.mutedForeground }]} numberOfLines={2}>
          {bodyPreview}
        </Text>
      )}
    </Pressable>
  );
}

export default function JournalScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const botPad = (Platform.OS === "web" ? 34 : insets.bottom) + 80;

  const { entries } = useJournal();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return entries;
    const q = search.toLowerCase();
    return entries.filter(
      e =>
        e.title.toLowerCase().includes(q) ||
        e.body.toLowerCase().includes(q) ||
        (e.verseRef ?? "").toLowerCase().includes(q)
    );
  }, [entries, search]);

  const handleNew = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push({ pathname: "/journal-entry", params: { id: "new" } });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* ── Header ── */}
      <View style={[styles.header, { paddingTop: topPad + 20, borderBottomColor: colors.border }]}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: colors.foreground }]}>Journal</Text>
          <Pressable
            onPress={handleNew}
            style={({ pressed }) => [
              styles.newBtn,
              { backgroundColor: colors.accent, opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <Feather name="plus" size={16} color="#fff" />
            <Text style={styles.newBtnText}>New Entry</Text>
          </Pressable>
        </View>

        {entries.length > 0 && (
          <View style={[styles.searchWrap, { backgroundColor: colors.muted, borderColor: colors.border }]}>
            <Feather name="search" size={14} color={colors.mutedForeground} />
            <TextInput
              style={[styles.searchInput, { color: colors.foreground }]}
              placeholder="Search journal…"
              placeholderTextColor={colors.mutedForeground}
              value={search}
              onChangeText={setSearch}
              clearButtonMode="while-editing"
            />
          </View>
        )}
      </View>

      {/* ── Entry list ── */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingTop: 12, paddingBottom: botPad, paddingHorizontal: 16 }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => (
          <EntryCard
            entry={item}
            onPress={() => {
              Haptics.selectionAsync();
              router.push({ pathname: "/journal-entry", params: { id: item.id } });
            }}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={[styles.emptyIconWrap, { backgroundColor: colors.muted }]}>
              <Feather name="book-open" size={28} color={colors.mutedForeground} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              {search ? "No matching entries" : "Your journal is empty"}
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.mutedForeground }]}>
              {search
                ? "Try a different search term"
                : "Record spiritual impressions, prayers, and reflections as you study"}
            </Text>
            {!search && (
              <Pressable
                onPress={handleNew}
                style={({ pressed }) => [
                  styles.emptyBtn,
                  { backgroundColor: colors.accent, opacity: pressed ? 0.8 : 1 },
                ]}
              >
                <Text style={styles.emptyBtnText}>Write first entry</Text>
              </Pressable>
            )}
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 30,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
  },
  newBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  newBtnText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: "#fff",
  },

  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    padding: 0,
  },

  /* Entry card */
  card: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    gap: 6,
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cardDate: {
    flex: 1,
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    letterSpacing: 0.3,
  },
  verseBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: StyleSheet.hairlineWidth,
  },
  verseBadgeText: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.2,
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    lineHeight: 22,
  },
  cardBody: {
    fontSize: 14,
    fontFamily: "Lora_400Regular_Italic",
    lineHeight: 22,
  },

  /* Empty */
  empty: {
    alignItems: "center",
    paddingTop: 70,
    gap: 12,
    paddingHorizontal: 40,
  },
  emptyIconWrap: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: {
    fontSize: 17,
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 21,
  },
  emptyBtn: {
    marginTop: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
  },
  emptyBtnText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: "#fff",
  },
});
