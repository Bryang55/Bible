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
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 70,
        friction: 12,
      }).start();
      loadVerse(selectedTranslation);
    } else {
      Animated.timing(slideAnim, {
        toValue: 600,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const loadVerse = async (translationId: string) => {
    setLoading(true);
    setError(null);
    try {
      const verses = await fetchChapter(book.apiName, chapter, translationId);
      const found = verses.find((v) => v.verse === verse);
      if (found) {
        setVerseText(found.text.trim());
      } else {
        setVerseText("");
        setError("Verse not available in this translation.");
      }
    } catch (e) {
      setError("Unable to load this translation. Please check your connection.");
      setVerseText("");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTranslation = (id: string) => {
    Haptics.selectionAsync();
    setSelectedTranslation(id);
    loadVerse(id);
  };

  const currentTranslation = availableTranslations.find((t) => t.id === selectedTranslation);
  const isOriginal = currentTranslation?.isOriginal;
  const langColor = isOriginal
    ? (currentTranslation?.language === "hebrew" ? colors.otColor : colors.ntColor)
    : colors.primary;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Animated.View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              paddingBottom: insets.bottom + 20,
              transform: [{ translateY: slideAnim }],
            },
          ]}
          onStartShouldSetResponder={() => true}
        >
          <View style={[styles.handle, { backgroundColor: colors.border }]} />

          <View style={styles.header}>
            <View>
              <Text style={[styles.reference, { color: colors.mutedForeground }]}>
                {book.name} {chapter}:{verse}
              </Text>
              <Text style={[styles.title, { color: colors.foreground }]}>
                Read in Another Language
              </Text>
            </View>
            <Pressable onPress={onClose} hitSlop={12}>
              <Feather name="x" size={22} color={colors.mutedForeground} />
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
              const tColor = t.isOriginal
                ? (t.language === "hebrew" ? colors.otColor : colors.ntColor)
                : colors.primary;
              return (
                <Pressable
                  key={t.id}
                  onPress={() => handleSelectTranslation(t.id)}
                  style={[
                    styles.tab,
                    {
                      backgroundColor: isSelected ? tColor : colors.secondary,
                      borderColor: isSelected ? tColor : colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.tabShort,
                      { color: isSelected ? "#fff" : colors.foreground },
                    ]}
                  >
                    {t.short}
                  </Text>
                  {t.isOriginal && (
                    <View
                      style={[
                        styles.originalDot,
                        { backgroundColor: isSelected ? "rgba(255,255,255,0.6)" : tColor },
                      ]}
                    />
                  )}
                </Pressable>
              );
            })}
          </ScrollView>

          <View
            style={[
              styles.verseCard,
              {
                backgroundColor: colors.background,
                borderColor: langColor + "40",
                borderLeftColor: langColor,
              },
            ]}
          >
            {currentTranslation?.isOriginal && (
              <View style={[styles.originalBadge, { backgroundColor: langColor + "15" }]}>
                <Feather name="star" size={10} color={langColor} />
                <Text style={[styles.originalBadgeText, { color: langColor }]}>
                  Original {currentTranslation.language === "hebrew" ? "Hebrew" : "Greek"} Manuscript
                </Text>
              </View>
            )}

            {loading ? (
              <View style={styles.loadingBox}>
                <ActivityIndicator color={langColor} />
                <Text style={[styles.loadingText, { color: colors.mutedForeground }]}>
                  Loading translation...
                </Text>
              </View>
            ) : error ? (
              <View style={styles.errorBox}>
                <Feather name="alert-circle" size={20} color={colors.destructive} />
                <Text style={[styles.errorText, { color: colors.mutedForeground }]}>
                  {error}
                </Text>
              </View>
            ) : (
              <Text
                style={[
                  styles.verseText,
                  {
                    color: colors.foreground,
                    fontFamily: currentTranslation?.isOriginal ? "Inter_400Regular" : "Inter_400Regular",
                    writingDirection: currentTranslation?.language === "hebrew" ? "rtl" : "ltr",
                  },
                ]}
              >
                {verseText}
              </Text>
            )}
          </View>

          <View style={styles.metaRow}>
            <Feather name="book-open" size={12} color={colors.mutedForeground} />
            <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
              {currentTranslation?.name || ""}
              {currentTranslation?.isOriginal ? " • Original Manuscript" : ""}
            </Text>
          </View>
        </Animated.View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    paddingTop: 12,
    paddingHorizontal: 20,
    ...(Platform.OS === "web" ? { maxWidth: 480, alignSelf: "center", width: "100%" } : {}),
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  reference: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    marginBottom: 2,
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },
  tabsScroll: {
    marginBottom: 16,
  },
  tabsContent: {
    gap: 8,
    paddingHorizontal: 2,
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
    gap: 6,
  },
  tabShort: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  originalDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  verseCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderLeftWidth: 4,
    padding: 18,
    marginBottom: 12,
    minHeight: 100,
  },
  originalBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 12,
  },
  originalBadgeText: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.3,
  },
  verseText: {
    fontSize: 17,
    lineHeight: 28,
  },
  loadingBox: {
    alignItems: "center",
    gap: 10,
    paddingVertical: 16,
  },
  loadingText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  errorBox: {
    alignItems: "center",
    gap: 8,
    paddingVertical: 10,
  },
  errorText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metaText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
});
