import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useBible } from "@/context/BibleContext";
import { useColors } from "@/hooks/useColors";

const FEATURED_PASSAGES = [
  { book: "John", bookId: 43, chapter: 3, desc: "Born of the Spirit" },
  { book: "Psalms", bookId: 19, chapter: 23, desc: "The Lord is my shepherd" },
  { book: "Genesis", bookId: 1, chapter: 1, desc: "In the beginning" },
  { book: "Romans", bookId: 45, chapter: 8, desc: "No condemnation in Christ" },
  { book: "Isaiah", bookId: 23, chapter: 53, desc: "The suffering servant" },
  { book: "Matthew", bookId: 40, chapter: 5, desc: "The Sermon on the Mount" },
];

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { lastRead, recentlyRead, translation } = useBible();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const go = (bookId: number, bookName: string, chapter: number) =>
    router.push({ pathname: "/reader", params: { bookId: String(bookId), bookName, chapter: String(chapter) } });

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.content, { paddingTop: topPad + 20, paddingBottom: (Platform.OS === "web" ? 34 : insets.bottom) + 80 }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.heroRow}>
        <Text style={[styles.heroTitle, { color: colors.foreground }]}>Holy Scripture</Text>
        <Text style={[styles.translationLabel, { color: colors.mutedForeground }]}>
          {translation.toUpperCase()}
        </Text>
      </View>

      <View style={[styles.rule, { backgroundColor: colors.border }]} />

      {lastRead ? (
        <Pressable
          onPress={() => go(lastRead.bookId, lastRead.bookName, lastRead.chapter)}
          style={({ pressed }) => [styles.continueRow, { opacity: pressed ? 0.5 : 1 }]}
        >
          <View style={{ flex: 1 }}>
            <Text style={[styles.continueLabel, { color: colors.mutedForeground }]}>Continue reading</Text>
            <Text style={[styles.continueRef, { color: colors.foreground }]}>
              {lastRead.bookName} {lastRead.chapter}
            </Text>
          </View>
          <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
        </Pressable>
      ) : (
        <Pressable
          onPress={() => router.push("/library")}
          style={({ pressed }) => [styles.continueRow, { opacity: pressed ? 0.5 : 1 }]}
        >
          <View style={{ flex: 1 }}>
            <Text style={[styles.continueLabel, { color: colors.mutedForeground }]}>Get started</Text>
            <Text style={[styles.continueRef, { color: colors.foreground }]}>Browse the library</Text>
          </View>
          <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
        </Pressable>
      )}

      <View style={[styles.rule, { backgroundColor: colors.border }]} />

      <View style={styles.quickRow}>
        <Pressable onPress={() => router.push("/library")} style={({ pressed }) => [styles.quickItem, { opacity: pressed ? 0.5 : 1 }]}>
          <Feather name="book" size={16} color={colors.mutedForeground} />
          <Text style={[styles.quickText, { color: colors.foreground }]}>Library</Text>
        </Pressable>
        <View style={[styles.quickDivider, { backgroundColor: colors.border }]} />
        <Pressable onPress={() => router.push("/(tabs)/search")} style={({ pressed }) => [styles.quickItem, { opacity: pressed ? 0.5 : 1 }]}>
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <Text style={[styles.quickText, { color: colors.foreground }]}>Search</Text>
        </Pressable>
        <View style={[styles.quickDivider, { backgroundColor: colors.border }]} />
        <Pressable onPress={() => router.push("/(tabs)/bookmarks")} style={({ pressed }) => [styles.quickItem, { opacity: pressed ? 0.5 : 1 }]}>
          <Feather name="bookmark" size={16} color={colors.mutedForeground} />
          <Text style={[styles.quickText, { color: colors.foreground }]}>Bookmarks</Text>
        </Pressable>
      </View>

      <View style={[styles.rule, { backgroundColor: colors.border }]} />

      <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Passages</Text>

      {FEATURED_PASSAGES.map((item, i) => (
        <Pressable
          key={i}
          onPress={() => go(item.bookId, item.book, item.chapter)}
          style={({ pressed }) => [
            styles.passageRow,
            { borderBottomColor: colors.border, opacity: pressed ? 0.5 : 1 },
          ]}
        >
          <View style={{ flex: 1 }}>
            <Text style={[styles.passageRef, { color: colors.foreground }]}>
              {item.book} {item.chapter}
            </Text>
            <Text style={[styles.passageDesc, { color: colors.mutedForeground }]}>{item.desc}</Text>
          </View>
          <Feather name="chevron-right" size={14} color={colors.mutedForeground} />
        </Pressable>
      ))}

      {recentlyRead.length > 0 && (
        <>
          <View style={[styles.rule, { backgroundColor: colors.border, marginTop: 24 }]} />
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>Recent</Text>
          {recentlyRead.slice(0, 5).map((item, i) => (
            <Pressable
              key={i}
              onPress={() => go(item.bookId, item.bookName, item.chapter)}
              style={({ pressed }) => [
                styles.passageRow,
                { borderBottomColor: colors.border, opacity: pressed ? 0.5 : 1 },
              ]}
            >
              <Text style={[styles.passageRef, { color: colors.foreground }]}>
                {item.bookName} {item.chapter}
              </Text>
              <Feather name="chevron-right" size={14} color={colors.mutedForeground} />
            </Pressable>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 24 },
  heroRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16 },
  heroTitle: { fontSize: 30, fontFamily: "Inter_700Bold", letterSpacing: -0.5 },
  translationLabel: { fontSize: 13, fontFamily: "Inter_400Regular", letterSpacing: 1 },
  rule: { height: StyleSheet.hairlineWidth, marginBottom: 0 },
  continueRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
  },
  continueLabel: { fontSize: 11, fontFamily: "Inter_400Regular", letterSpacing: 0.5, marginBottom: 3, textTransform: "uppercase" },
  continueRef: { fontSize: 20, fontFamily: "Inter_600SemiBold" },
  quickRow: { flexDirection: "row", alignItems: "center", paddingVertical: 14 },
  quickItem: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7, paddingVertical: 4 },
  quickDivider: { width: StyleSheet.hairlineWidth, height: 20 },
  quickText: { fontSize: 14, fontFamily: "Inter_400Regular" },
  sectionTitle: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 1.2, textTransform: "uppercase", paddingVertical: 14 },
  passageRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  passageRef: { fontSize: 15, fontFamily: "Inter_500Medium", marginBottom: 2 },
  passageDesc: { fontSize: 12, fontFamily: "Inter_400Regular" },
});
