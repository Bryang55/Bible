import { Feather } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { BOOKS, type BibleBook } from "@/constants/bible";
import { useColors } from "@/hooks/useColors";

export default function LibraryScreen() {
  const colors = useColors();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "OT" | "NT">("all");

  const filtered = useMemo(() => {
    return BOOKS.filter((b) => {
      const matchQ = b.name.toLowerCase().includes(query.toLowerCase());
      const matchF = filter === "all" || b.testament === filter;
      return matchQ && matchF;
    });
  }, [query, filter]);

  const otBooks = filtered.filter((b) => b.testament === "OT");
  const ntBooks = filtered.filter((b) => b.testament === "NT");

  const navigateToChapters = (book: BibleBook) =>
    router.push({ pathname: "/chapters", params: { bookId: String(book.id), bookName: book.name } });

  return (
    <>
      <Stack.Screen options={{ title: "Library", headerBackTitle: "Home" }} />
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.searchRow, { borderBottomColor: colors.foreground }]}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search books..."
            placeholderTextColor={colors.mutedForeground}
            style={[styles.searchInput, { color: colors.foreground }]}
          />
          {query.length > 0 ? (
            <Pressable onPress={() => setQuery("")} hitSlop={8}>
              <Feather name="x" size={15} color={colors.mutedForeground} />
            </Pressable>
          ) : (
            <Feather name="search" size={15} color={colors.mutedForeground} />
          )}
        </View>

        <View style={styles.filterRow}>
          {(["all", "OT", "NT"] as const).map((f) => {
            const isActive = filter === f;
            return (
              <Pressable
                key={f}
                onPress={() => setFilter(f)}
                style={[styles.filterBtn, isActive && { borderBottomColor: colors.foreground, borderBottomWidth: 1.5 }]}
              >
                <Text style={[styles.filterText, { color: isActive ? colors.foreground : colors.mutedForeground }]}>
                  {f === "all" ? "All" : f === "OT" ? "Old Testament" : "New Testament"}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {(filter === "all" || filter === "OT") && otBooks.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>
              Old Testament · {otBooks.length} books
            </Text>
            <View style={[styles.rule, { backgroundColor: colors.border }]} />
            {otBooks.map((book) => (
              <BookRow key={book.id} book={book} onPress={navigateToChapters} colors={colors} />
            ))}
          </View>
        )}

        {(filter === "all" || filter === "NT") && ntBooks.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>
              New Testament · {ntBooks.length} books
            </Text>
            <View style={[styles.rule, { backgroundColor: colors.border }]} />
            {ntBooks.map((book) => (
              <BookRow key={book.id} book={book} onPress={navigateToChapters} colors={colors} />
            ))}
          </View>
        )}
      </ScrollView>
    </>
  );
}

function BookRow({
  book,
  onPress,
  colors,
}: {
  book: BibleBook;
  onPress: (b: BibleBook) => void;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <Pressable
      onPress={() => onPress(book)}
      style={({ pressed }) => [
        styles.bookRow,
        { borderBottomColor: colors.border, opacity: pressed ? 0.5 : 1 },
      ]}
    >
      <Text style={[styles.bookShort, { color: colors.mutedForeground }]}>{book.shortName}</Text>
      <Text style={[styles.bookName, { color: colors.foreground }]}>{book.name}</Text>
      <Text style={[styles.bookChapters, { color: colors.mutedForeground }]}>
        {book.chapters} {book.chapters === 1 ? "ch" : "chs"}
      </Text>
      <Feather name="chevron-right" size={14} color={colors.mutedForeground} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 24, paddingBottom: 40 },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingBottom: 8,
    borderBottomWidth: 1,
    marginBottom: 16,
    marginTop: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    padding: 0,
  },
  filterRow: {
    flexDirection: "row",
    gap: 20,
    marginBottom: 24,
  },
  filterBtn: {
    paddingBottom: 6,
    borderBottomWidth: 1.5,
    borderBottomColor: "transparent",
  },
  filterText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  section: { marginBottom: 28 },
  sectionTitle: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  rule: { height: StyleSheet.hairlineWidth, marginBottom: 0 },
  bookRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  bookShort: { width: 36, fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 0.3 },
  bookName: { flex: 1, fontSize: 15, fontFamily: "Inter_400Regular" },
  bookChapters: { fontSize: 12, fontFamily: "Inter_400Regular" },
});
