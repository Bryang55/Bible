import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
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
import { useBible } from "@/context/BibleContext";
import { searchVerses, type BibleVerse } from "@/services/bibleApi";
import { useColors } from "@/hooks/useColors";

export default function SearchScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { translation } = useBible();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<BibleVerse[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await searchVerses(query.trim(), translation);
      setResults(res);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const navigateToVerse = (item: BibleVerse) => {
    const book = BOOKS.find(
      (b) => b.name.toLowerCase() === item.book_name.toLowerCase() ||
             b.apiName === item.book_id
    );
    if (!book) return;
    router.push({
      pathname: "/reader",
      params: {
        bookId: String(book.id),
        bookName: book.name,
        chapter: String(item.chapter),
      },
    });
  };

  const highlight = (text: string, q: string) => {
    if (!q) return [{ text, bold: false }];
    const parts = text.split(new RegExp(`(${q})`, "gi"));
    return parts.map((p) => ({
      text: p,
      bold: p.toLowerCase() === q.toLowerCase(),
    }));
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          {
            paddingTop: topPad + 16,
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.title, { color: colors.foreground }]}>Search</Text>
        <View
          style={[
            styles.inputRow,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Feather name="search" size={18} color={colors.mutedForeground} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSearch}
            placeholder="Search verses, keywords..."
            placeholderTextColor={colors.mutedForeground}
            returnKeyType="search"
            style={[styles.input, { color: colors.foreground }]}
            autoCorrect={false}
          />
          {query.length > 0 && (
            <Pressable onPress={() => { setQuery(""); setResults([]); setSearched(false); }}>
              <Feather name="x" size={16} color={colors.mutedForeground} />
            </Pressable>
          )}
        </View>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.mutedForeground }]}>
            Searching scriptures...
          </Text>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item, i) => `${item.book_name}-${item.chapter}-${item.verse}-${i}`}
          contentContainerStyle={[
            styles.listContent,
            {
              paddingBottom: (Platform.OS === "web" ? 34 : insets.bottom) + 80,
            },
          ]}
          ListEmptyComponent={
            searched ? (
              <View style={styles.empty}>
                <Feather name="search" size={44} color={colors.mutedForeground} />
                <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
                  No results found
                </Text>
                <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
                  Try a different keyword or verse reference
                </Text>
              </View>
            ) : (
              <View style={styles.empty}>
                <Feather name="book-open" size={44} color={colors.mutedForeground} />
                <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
                  Search the Scriptures
                </Text>
                <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
                  Enter a keyword, verse, or reference to begin
                </Text>
              </View>
            )
          }
          renderItem={({ item }) => {
            const book = BOOKS.find(
              (b) =>
                b.name.toLowerCase() === item.book_name.toLowerCase() ||
                b.apiName === item.book_id
            );
            const isOT = book?.testament === "OT";
            const tagColor = isOT ? colors.otColor : colors.ntColor;
            const parts = highlight(item.text.trim(), query);

            return (
              <Pressable
                onPress={() => navigateToVerse(item)}
                style={({ pressed }) => [
                  styles.resultItem,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
              >
                <View style={styles.resultHeader}>
                  <Text style={[styles.resultRef, { color: colors.foreground }]}>
                    {item.book_name} {item.chapter}:{item.verse}
                  </Text>
                  <View style={[styles.resultTag, { backgroundColor: tagColor + "20" }]}>
                    <Text style={[styles.resultTagText, { color: tagColor }]}>
                      {isOT ? "OT" : "NT"}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.resultText, { color: colors.mutedForeground }]} numberOfLines={3}>
                  {parts.map((part, i) => (
                    <Text
                      key={i}
                      style={
                        part.bold
                          ? { color: colors.primary, fontFamily: "Inter_700Bold" }
                          : {}
                      }
                    >
                      {part.text}
                    </Text>
                  ))}
                </Text>
              </Pressable>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", marginBottom: 14 },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  input: { flex: 1, fontSize: 16, fontFamily: "Inter_400Regular", padding: 0 },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  loadingText: { fontSize: 14, fontFamily: "Inter_400Regular" },
  listContent: { padding: 16, gap: 10 },
  empty: {
    alignItems: "center",
    paddingTop: 60,
    gap: 10,
    paddingHorizontal: 32,
  },
  emptyTitle: { fontSize: 18, fontFamily: "Inter_600SemiBold" },
  emptyText: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center", lineHeight: 20 },
  resultItem: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 8,
  },
  resultHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  resultRef: { fontSize: 15, fontFamily: "Inter_700Bold" },
  resultTag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  resultTagText: { fontSize: 11, fontFamily: "Inter_700Bold" },
  resultText: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 22 },
});
