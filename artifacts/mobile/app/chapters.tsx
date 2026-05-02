import { router, Stack, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { getBookById } from "@/constants/bible";
import { useColors } from "@/hooks/useColors";

export default function ChaptersScreen() {
  const colors = useColors();
  const { bookId, bookName } = useLocalSearchParams<{
    bookId: string;
    bookName: string;
  }>();

  const book = getBookById(Number(bookId));
  const chapters = book ? Array.from({ length: book.chapters }, (_, i) => i + 1) : [];
  const isOT = book?.testament === "OT";
  const accentColor = isOT ? colors.otColor : colors.ntColor;

  const navigateToReader = (chapter: number) => {
    router.push({
      pathname: "/reader",
      params: {
        bookId: bookId ?? "",
        bookName: bookName ?? "",
        chapter: String(chapter),
      },
    });
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: bookName || "Chapters",
          headerBackTitle: "Library",
        }}
      />
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.bookHeader, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
          <View style={[styles.langBadge, { backgroundColor: accentColor + "20" }]}>
            <Text style={[styles.langText, { color: accentColor }]}>
              {book?.testament === "OT" ? "Hebrew Original" : "Greek Original"}
            </Text>
          </View>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
            {book?.chapters} {book?.chapters === 1 ? "Chapter" : "Chapters"}
          </Text>
        </View>

        <FlatList
          data={chapters}
          keyExtractor={(item) => String(item)}
          numColumns={5}
          contentContainerStyle={styles.grid}
          renderItem={({ item: chapter }) => (
            <Pressable
              onPress={() => navigateToReader(chapter)}
              style={({ pressed }) => [
                styles.chapterBtn,
                {
                  backgroundColor: pressed ? accentColor : colors.card,
                  borderColor: accentColor + "60",
                },
              ]}
            >
              <Text
                style={[
                  styles.chapterNum,
                  { color: colors.foreground },
                ]}
              >
                {chapter}
              </Text>
            </Pressable>
          )}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bookHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  langBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  langText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  subtitle: { fontSize: 13, fontFamily: "Inter_400Regular" },
  grid: {
    padding: 16,
    gap: 10,
  },
  chapterBtn: {
    flex: 1,
    margin: 5,
    height: 54,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  chapterNum: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
});
