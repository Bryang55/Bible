import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BOOKS } from "@/constants/bible";
import { useBookmarks } from "@/context/BookmarksContext";
import { useColors } from "@/hooks/useColors";

export default function BookmarksScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { bookmarks, removeBookmark } = useBookmarks();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const handleDelete = (id: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert("Remove Bookmark", "Remove this saved verse?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: () => removeBookmark(id),
      },
    ]);
  };

  const navigateToVerse = (bookId: number, bookName: string, chapter: number) => {
    router.push({
      pathname: "/reader",
      params: { bookId: String(bookId), bookName, chapter: String(chapter) },
    });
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
        <Text style={[styles.title, { color: colors.foreground }]}>Bookmarks</Text>
        <Text style={[styles.count, { color: colors.mutedForeground }]}>
          {bookmarks.length} saved {bookmarks.length === 1 ? "verse" : "verses"}
        </Text>
      </View>

      <FlatList
        data={bookmarks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingBottom: (Platform.OS === "web" ? 34 : insets.bottom) + 80,
          },
        ]}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="bookmark" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              No bookmarks yet
            </Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Tap any verse while reading to save it here
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const book = BOOKS.find((b) => b.id === item.bookId);
          const isOT = book?.testament === "OT";
          const tagColor = isOT ? colors.otColor : colors.ntColor;

          return (
            <Pressable
              onPress={() => navigateToVerse(item.bookId, item.bookName, item.chapter)}
              style={({ pressed }) => [
                styles.card,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <View style={[styles.accentBar, { backgroundColor: tagColor }]} />
              <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                  <View>
                    <Text style={[styles.reference, { color: colors.foreground }]}>
                      {item.bookName} {item.chapter}:{item.verse}
                    </Text>
                    <Text style={[styles.translationLabel, { color: colors.mutedForeground }]}>
                      {item.translation.toUpperCase()}
                    </Text>
                  </View>
                  <Pressable
                    onPress={() => handleDelete(item.id)}
                    hitSlop={12}
                    style={styles.deleteBtn}
                  >
                    <Feather name="trash-2" size={16} color={colors.mutedForeground} />
                  </Pressable>
                </View>
                <Text
                  style={[styles.verseText, { color: colors.mutedForeground }]}
                  numberOfLines={3}
                >
                  {item.verseText}
                </Text>
              </View>
            </Pressable>
          );
        }}
      />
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
  title: { fontSize: 28, fontFamily: "Inter_700Bold", marginBottom: 4 },
  count: { fontSize: 13, fontFamily: "Inter_400Regular" },
  listContent: { padding: 16, gap: 10 },
  empty: {
    alignItems: "center",
    paddingTop: 80,
    gap: 10,
    paddingHorizontal: 32,
  },
  emptyTitle: { fontSize: 18, fontFamily: "Inter_600SemiBold" },
  emptyText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 20,
  },
  card: {
    flexDirection: "row",
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
  },
  accentBar: { width: 4 },
  cardContent: { flex: 1, padding: 14, gap: 8 },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  reference: { fontSize: 15, fontFamily: "Inter_700Bold" },
  translationLabel: { fontSize: 11, fontFamily: "Inter_500Medium", marginTop: 2 },
  deleteBtn: { padding: 4 },
  verseText: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 21 },
});
