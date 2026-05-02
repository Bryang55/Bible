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

  const navigateToChapters = (book: BibleBook) => {
    router.push({
      pathname: "/chapters",
      params: { bookId: String(book.id), bookName: book.name },
    });
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: "Library",
          headerBackTitle: "Home",
        }}
      />
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.searchRow,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search books..."
            placeholderTextColor={colors.mutedForeground}
            style={[styles.searchInput, { color: colors.foreground }]}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery("")}>
              <Feather name="x" size={15} color={colors.mutedForeground} />
            </Pressable>
          )}
        </View>

        <View style={styles.filterRow}>
          {(["all", "OT", "NT"] as const).map((f) => (
            <Pressable
              key={f}
              onPress={() => setFilter(f)}
              style={[
                styles.filterBtn,
                {
                  backgroundColor:
                    filter === f
                      ? f === "OT"
                        ? colors.otColor
                        : f === "NT"
                        ? colors.ntColor
                        : colors.primary
                      : colors.secondary,
                  borderColor:
                    filter === f
                      ? f === "OT"
                        ? colors.otColor
                        : f === "NT"
                        ? colors.ntColor
                        : colors.primary
                      : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: filter === f ? "#fff" : colors.foreground },
                ]}
              >
                {f === "all" ? "All Books" : f === "OT" ? "Old Testament" : "New Testament"}
              </Text>
            </Pressable>
          ))}
        </View>

        {(filter === "all" || filter === "OT") && otBooks.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionDot, { backgroundColor: colors.otColor }]} />
              <Text style={[styles.sectionTitle, { color: colors.otColor }]}>
                Old Testament
              </Text>
              <Text style={[styles.sectionCount, { color: colors.mutedForeground }]}>
                {otBooks.length} books
              </Text>
            </View>
            <View style={styles.grid}>
              {otBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onPress={navigateToChapters}
                  colors={colors}
                />
              ))}
            </View>
          </View>
        )}

        {(filter === "all" || filter === "NT") && ntBooks.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionDot, { backgroundColor: colors.ntColor }]} />
              <Text style={[styles.sectionTitle, { color: colors.ntColor }]}>
                New Testament
              </Text>
              <Text style={[styles.sectionCount, { color: colors.mutedForeground }]}>
                {ntBooks.length} books
              </Text>
            </View>
            <View style={styles.grid}>
              {ntBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onPress={navigateToChapters}
                  colors={colors}
                />
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </>
  );
}

function BookCard({
  book,
  onPress,
  colors,
}: {
  book: BibleBook;
  onPress: (b: BibleBook) => void;
  colors: ReturnType<typeof useColors>;
}) {
  const isOT = book.testament === "OT";
  const accentColor = isOT ? colors.otColor : colors.ntColor;

  return (
    <Pressable
      onPress={() => onPress(book)}
      style={({ pressed }) => [
        styles.bookCard,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <View style={[styles.bookAccent, { backgroundColor: accentColor }]} />
      <Text style={[styles.bookShort, { color: colors.mutedForeground }]}>
        {book.shortName}
      </Text>
      <Text style={[styles.bookName, { color: colors.foreground }]} numberOfLines={2}>
        {book.name}
      </Text>
      <Text style={[styles.chapterCount, { color: colors.mutedForeground }]}>
        {book.chapters} {book.chapters === 1 ? "ch" : "chs"}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    padding: 0,
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  filterBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  section: { marginBottom: 24 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  sectionDot: { width: 10, height: 10, borderRadius: 5 },
  sectionTitle: { fontSize: 16, fontFamily: "Inter_700Bold", flex: 1 },
  sectionCount: { fontSize: 12, fontFamily: "Inter_400Regular" },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  bookCard: {
    width: "30.5%",
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    overflow: "hidden",
    gap: 4,
  },
  bookAccent: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
  },
  bookShort: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.5,
    marginTop: 6,
  },
  bookName: { fontSize: 13, fontFamily: "Inter_600SemiBold", lineHeight: 18 },
  chapterCount: { fontSize: 11, fontFamily: "Inter_400Regular" },
});
