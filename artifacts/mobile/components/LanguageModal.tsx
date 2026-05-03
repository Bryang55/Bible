import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { TRANSLATIONS, type BibleBook, type Translation } from "@/constants/bible";
import { fetchChapter } from "@/services/bibleApi";
import { useColors } from "@/hooks/useColors";

const USE_NATIVE_DRIVER = Platform.OS !== "web";

interface Props {
  book: BibleBook;
  chapter: number;
  verse: number;
  visible: boolean;
  onClose: () => void;
}

export default function LanguageModal({ book, chapter, verse, visible, onClose }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const slideAnim = React.useRef(new Animated.Value(600)).current;
  const [selectedTranslation, setSelectedTranslation] = useState<string>("kjv");
  const [verseText, setVerseText] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const availableTranslations = TRANSLATIONS.filter((t) => {
    if (book.testament === "OT") return t.otAvailable !== false;
    if (book.testament === "NT") return t.ntAvailable !== false;
    return true;
  });

  useEffect(() => {
    if (visible) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: USE_NATIVE_DRIVER,
        tension: 70,
        friction: 12,
      }).start();
      loadVerse(selectedTranslation);
    } else {
      Animated.timing(slideAnim, {
        toValue: 600,
        duration: 220,
        useNativeDriver: USE_NATIVE_DRIVER,
      }).start();
    }
  }, [visible]);

  const loadVerse = async (translationId: string) => {
    setLoading(true);
    setError(null);
    try {
      const verses = await fetchChapter(book.apiName, chapter, translationId);
      const found = verses.find((v) => v.verse === verse);
      setVerseText(found?.text.trim() ?? "");
      if (!found) setError("Verse not available in this translation.");
    } catch {
      setError("Unable to load. Check your connection.");
      setVerseText("");
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (id: string) => {
    Haptics.selectionAsync();
    setSelectedTranslation(id);
    loadVerse(id);
  };

  const currentTranslation = availableTranslations.find((t) => t.id === selectedTranslation);

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Animated.View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.background,
              borderColor: colors.border,
              paddingBottom: insets.bottom + 20,
              transform: [{ translateY: slideAnim }],
            },
          ]}
          onStartShouldSetResponder={() => true}
        >
          <View style={[styles.handle, { backgroundColor: colors.border }]} />

          <View style={styles.header}>
            <Text style={[styles.reference, { color: colors.foreground }]}>
              {book.name} {chapter}:{verse}
            </Text>
            <Pressable onPress={onClose} hitSlop={12}>
              <Feather name="x" size={20} color={colors.mutedForeground} />
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.tabsScroll}
            contentContainerStyle={styles.tabsContent}
          >
            {availableTranslations.map((t: Translation) => {
              const isSelected = selectedTranslation === t.id;
              return (
                <Pressable
                  key={t.id}
                  onPress={() => handleSelect(t.id)}
                  style={[
                    styles.tab,
                    isSelected && { borderBottomColor: colors.foreground, borderBottomWidth: 1.5 },
                  ]}
                >
                  <Text style={[styles.tabText, { color: isSelected ? colors.foreground : colors.mutedForeground }]}>
                    {t.short}
                  </Text>
                  {t.isOriginal && (
                    <Text style={[styles.tabOriginal, { color: colors.mutedForeground }]}>orig</Text>
                  )}
                </Pressable>
              );
            })}
          </ScrollView>

          <View style={[styles.rule, { backgroundColor: colors.border }]} />

          <View style={styles.verseArea}>
            {loading ? (
              <View style={styles.loadingRow}>
                <ActivityIndicator color={colors.mutedForeground} size="small" />
                <Text style={[styles.hintText, { color: colors.mutedForeground }]}>Loading...</Text>
              </View>
            ) : error ? (
              <Text style={[styles.hintText, { color: colors.mutedForeground }]}>{error}</Text>
            ) : (
              <Text
                style={[
                  styles.verseText,
                  {
                    color: colors.foreground,
                    writingDirection: currentTranslation?.language === "hebrew" ? "rtl" : "ltr",
                  },
                ]}
              >
                {verseText}
              </Text>
            )}
          </View>

          <Text style={[styles.translationName, { color: colors.mutedForeground }]}>
            {currentTranslation?.name}
            {currentTranslation?.isOriginal ? " · original manuscript" : ""}
          </Text>
        </Animated.View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderRightWidth: StyleSheet.hairlineWidth,
    paddingTop: 12,
    paddingHorizontal: 24,
    ...(Platform.OS === "web" ? { maxWidth: 480, alignSelf: "center", width: "100%" } : {}),
  },
  handle: {
    width: 36,
    height: 3,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  reference: { fontSize: 18, fontFamily: "Inter_600SemiBold" },
  tabsScroll: { marginBottom: 12 },
  tabsContent: { gap: 20, paddingBottom: 2 },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingBottom: 8,
    borderBottomWidth: 1.5,
    borderBottomColor: "transparent",
  },
  tabText: { fontSize: 14, fontFamily: "Inter_500Medium" },
  tabOriginal: { fontSize: 9, fontFamily: "Inter_400Regular", letterSpacing: 0.3 },
  rule: { height: StyleSheet.hairlineWidth, marginBottom: 20 },
  verseArea: { minHeight: 80, marginBottom: 16 },
  loadingRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  hintText: { fontSize: 14, fontFamily: "Inter_400Regular" },
  verseText: { fontSize: 18, fontFamily: "Inter_400Regular", lineHeight: 30 },
  translationName: { fontSize: 11, fontFamily: "Inter_400Regular", letterSpacing: 0.3 },
});
