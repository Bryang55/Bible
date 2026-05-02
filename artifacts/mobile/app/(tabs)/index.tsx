import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BOOKS } from "@/constants/bible";
import { useBible } from "@/context/BibleContext";
import { useColors } from "@/hooks/useColors";

const FEATURED_PASSAGES = [
  { book: "John", bookId: 43, chapter: 3, verse: "1–21", tag: "NT" },
  { book: "Psalms", bookId: 19, chapter: 23, verse: "1–6", tag: "OT" },
  { book: "Genesis", bookId: 1, chapter: 1, verse: "1–31", tag: "OT" },
  { book: "Romans", bookId: 45, chapter: 8, verse: "1–39", tag: "NT" },
  { book: "Isaiah", bookId: 23, chapter: 53, verse: "1–12", tag: "OT" },
];

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { lastRead, recentlyRead, translation } = useBible();

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const navigateToReader = (bookId: number, bookName: string, chapter: number) => {
    router.push({
      pathname: "/reader",
      params: { bookId: String(bookId), bookName, chapter: String(chapter) },
    });
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: topPad + 16,
          paddingBottom: (Platform.OS === "web" ? 34 : insets.bottom) + 80,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.heroRow}>
        <View>
          <Text style={[styles.greeting, { color: colors.mutedForeground }]}>
            Welcome back
          </Text>
          <Text style={[styles.heroTitle, { color: colors.foreground }]}>
            Holy Scripture
          </Text>
        </View>
        <View style={[styles.translationPill, { backgroundColor: colors.primary + "20", borderColor: colors.primary + "40" }]}>
          <Text style={[styles.translationText, { color: colors.primary }]}>
            {translation.toUpperCase()}
          </Text>
        </View>
      </View>

      {lastRead && (
        <Pressable
          onPress={() => navigateToReader(lastRead.bookId, lastRead.bookName, lastRead.chapter)}
          style={({ pressed }) => [
            styles.continueCard,
            {
              backgroundColor: colors.primary,
              opacity: pressed ? 0.88 : 1,
            },
          ]}
        >
          <View>
            <Text style={styles.continueLabel}>Continue Reading</Text>
            <Text style={styles.continuRef}>
              {lastRead.bookName} • Chapter {lastRead.chapter}
            </Text>
            <Text style={styles.continueTranslation}>
              {lastRead.translation.toUpperCase()}
            </Text>
          </View>
          <View style={styles.continueArrow}>
            <Feather name="arrow-right" size={22} color="#fff" />
          </View>
        </Pressable>
      )}

      {!lastRead && (
        <Pressable
          onPress={() => router.push("/library")}
          style={({ pressed }) => [
            styles.startCard,
            { backgroundColor: colors.primary, opacity: pressed ? 0.88 : 1 },
          ]}
        >
          <Feather name="book-open" size={24} color="#fff" />
          <View style={{ flex: 1 }}>
            <Text style={styles.startTitle}>Begin Reading</Text>
            <Text style={styles.startSub}>Explore all 66 books of the Bible</Text>
          </View>
          <Feather name="chevron-right" size={20} color="rgba(255,255,255,0.7)" />
        </Pressable>
      )}

      <View style={styles.quickGrid}>
        <Pressable
          onPress={() => router.push("/library")}
          style={[styles.quickCard, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <View style={[styles.quickIcon, { backgroundColor: colors.otColor + "20" }]}>
            <Feather name="book" size={20} color={colors.otColor} />
          </View>
          <Text style={[styles.quickLabel, { color: colors.foreground }]}>Library</Text>
          <Text style={[styles.quickSub, { color: colors.mutedForeground }]}>66 books</Text>
        </Pressable>

        <Pressable
          onPress={() => router.push("/(tabs)/search")}
          style={[styles.quickCard, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <View style={[styles.quickIcon, { backgroundColor: colors.ntColor + "20" }]}>
            <Feather name="search" size={20} color={colors.ntColor} />
          </View>
          <Text style={[styles.quickLabel, { color: colors.foreground }]}>Search</Text>
          <Text style={[styles.quickSub, { color: colors.mutedForeground }]}>Find verses</Text>
        </Pressable>

        <Pressable
          onPress={() => router.push("/(tabs)/bookmarks")}
          style={[styles.quickCard, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <View style={[styles.quickIcon, { backgroundColor: colors.accent + "20" }]}>
            <Feather name="bookmark" size={20} color={colors.accent} />
          </View>
          <Text style={[styles.quickLabel, { color: colors.foreground }]}>Saved</Text>
          <Text style={[styles.quickSub, { color: colors.mutedForeground }]}>Bookmarks</Text>
        </Pressable>
      </View>

      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
        Featured Passages
      </Text>

      <View style={styles.featuredList}>
        {FEATURED_PASSAGES.map((item, i) => {
          const isOT = item.tag === "OT";
          const tagColor = isOT ? colors.otColor : colors.ntColor;
          return (
            <Pressable
              key={i}
              onPress={() => navigateToReader(item.bookId, item.book, item.chapter)}
              style={({ pressed }) => [
                styles.featuredItem,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <View style={[styles.featuredAccent, { backgroundColor: tagColor }]} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.featuredBook, { color: colors.foreground }]}>
                  {item.book} {item.chapter}
                </Text>
                <Text style={[styles.featuredVerses, { color: colors.mutedForeground }]}>
                  Verses {item.verse}
                </Text>
              </View>
              <View style={[styles.featuredTag, { backgroundColor: tagColor + "20" }]}>
                <Text style={[styles.featuredTagText, { color: tagColor }]}>{item.tag}</Text>
              </View>
              <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
            </Pressable>
          );
        })}
      </View>

      {recentlyRead.length > 0 && (
        <>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Recently Read
          </Text>
          <View style={styles.recentList}>
            {recentlyRead.slice(0, 5).map((item, i) => (
              <Pressable
                key={i}
                onPress={() => navigateToReader(item.bookId, item.bookName, item.chapter)}
                style={({ pressed }) => [
                  styles.recentItem,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
              >
                <View
                  style={[
                    styles.recentDot,
                    { backgroundColor: colors.accent },
                  ]}
                />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.recentBook, { color: colors.foreground }]}>
                    {item.bookName} {item.chapter}
                  </Text>
                  <Text style={[styles.recentTrans, { color: colors.mutedForeground }]}>
                    {item.translation.toUpperCase()}
                  </Text>
                </View>
                <Feather name="chevron-right" size={14} color={colors.mutedForeground} />
              </Pressable>
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 20 },
  heroRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
  },
  greeting: { fontSize: 13, fontFamily: "Inter_400Regular", marginBottom: 2 },
  heroTitle: { fontSize: 28, fontFamily: "Inter_700Bold" },
  translationPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  translationText: { fontSize: 13, fontFamily: "Inter_700Bold" },
  continueCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  continueLabel: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  continuRef: {
    color: "#fff",
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    marginBottom: 2,
  },
  continueTranslation: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  continueArrow: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  startCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  startTitle: { color: "#fff", fontSize: 17, fontFamily: "Inter_700Bold" },
  startSub: { color: "rgba(255,255,255,0.75)", fontSize: 13, fontFamily: "Inter_400Regular", marginTop: 2 },
  quickGrid: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 28,
  },
  quickCard: {
    flex: 1,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    alignItems: "center",
    gap: 8,
  },
  quickIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  quickLabel: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  quickSub: { fontSize: 11, fontFamily: "Inter_400Regular" },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    marginBottom: 12,
  },
  featuredList: { gap: 8, marginBottom: 28 },
  featuredItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 12,
    borderWidth: 1,
    overflow: "hidden",
    paddingRight: 14,
    paddingVertical: 14,
  },
  featuredAccent: { width: 4, height: "100%", alignSelf: "stretch" },
  featuredBook: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  featuredVerses: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  featuredTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  featuredTagText: { fontSize: 11, fontFamily: "Inter_700Bold" },
  recentList: { gap: 8 },
  recentItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  recentDot: { width: 8, height: 8, borderRadius: 4 },
  recentBook: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  recentTrans: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 1 },
});
