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
      (b) => b.name.toLowerCase() === item.book_name.toLowerCase() || b.apiName === item.book_id
    );
    if (!book) return;
    router.push({ pathname: "/reader", params: { bookId: String(book.id), bookName: book.name, chapter: String(item.chapter) } });
  };

  const highlight = (text: string, q: string) => {
    if (!q) return [{ text, bold: false }];
    const parts = text.split(new RegExp(`(${q})`, "gi"));
    return parts.map((p) => ({ text: p, bold: p.toLowerCase() === q.toLowerCase() }));
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 20, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Search</Text>
        <View style={[styles.inputRow, { borderBottomColor: colors.foreground }]}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSearch}
            placeholder="Keyword, verse, or reference..."
            placeholderTextColor={colors.mutedForeground}
            returnKeyType="search"
            style={[styles.input, { color: colors.foreground }]}
            autoCorrect={false}
          />
          {query.length > 0 ? (
            <Pressable onPress={() => { setQuery(""); setResults([]); setSearched(false); }} hitSlop={8}>
              <Feather name="x" size={16} color={colors.mutedForeground} />
            </Pressable>
          ) : (
            <Feather name="search" size={16} color={colors.mutedForeground} />
          )}
        </View>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.mutedForeground} />
          <Text style={[styles.hint, { color: colors.mutedForeground }]}>Searching scriptures...</Text>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item, i) => `${item.book_name}-${item.chapter}-${item.verse}-${i}`}
          contentContainerStyle={[styles.listContent, { paddingBottom: (Platform.OS === "web" ? 34 : insets.bottom) + 80 }]}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={[styles.emptyTitle, { color: colors.mutedForeground }]}>
                {searched ? "No results" : "Search the scriptures"}
              </Text>
              <Text style={[styles.emptyHint, { color: colors.mutedForeground }]}>
                {searched ? "Try a different keyword" : "Enter a word, phrase, or reference"}
              </Text>
            </View>
          }
          renderItem={({ item, index }) => {
            const book = BOOKS.find(
              (b) => b.name.toLowerCase() === item.book_name.toLowerCase() || b.apiName === item.book_id
            );
            const parts = highlight(item.text.trim(), query);
            return (
              <Pressable
                onPress={() => navigateToVerse(item)}
                style={({ pressed }) => [
                  styles.result,
                  { borderBottomColor: colors.border, opacity: pressed ? 0.5 : 1 },
                ]}
              >
                <Text style={[styles.resultRef, { color: colors.mutedForeground }]}>
                  {item.book_name} {item.chapter}:{item.verse}
                  {book ? `  ·  ${book.testament}` : ""}
                </Text>
                <Text style={[styles.resultText, { color: colors.foreground }]} numberOfLines={3}>
                  {parts.map((part, i) => (
                    <Text
                      key={i}
                      style={part.bold ? { fontFamily: "Inter_700Bold" } : {}}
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
  header: { paddingHorizontal: 24, paddingBottom: 16, borderBottomWidth: StyleSheet.hairlineWidth },
  title: { fontSize: 30, fontFamily: "Inter_700Bold", letterSpacing: -0.5, marginBottom: 16 },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    paddingBottom: 8,
  },
  input: { flex: 1, fontSize: 16, fontFamily: "Inter_400Regular", padding: 0 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 10 },
  hint: { fontSize: 14, fontFamily: "Inter_400Regular" },
  listContent: { paddingHorizontal: 24 },
  empty: { paddingTop: 60, alignItems: "center", gap: 8 },
  emptyTitle: { fontSize: 16, fontFamily: "Inter_500Medium" },
  emptyHint: { fontSize: 13, fontFamily: "Inter_400Regular" },
  result: {
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 5,
  },
  resultRef: { fontSize: 11, fontFamily: "Inter_500Medium", letterSpacing: 0.4, textTransform: "uppercase" },
  resultText: { fontSize: 15, fontFamily: "Inter_400Regular", lineHeight: 23 },
});
