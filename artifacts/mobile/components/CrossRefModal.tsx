import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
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

import { type BibleBook, BOOKS } from "@/constants/bible";
import {
  getCrossRefs,
  TYPE_LABELS,
  type CrossRef,
  type CrossRefType,
} from "@/constants/crossRefs";
import { useBible } from "@/context/BibleContext";
import { fetchChapter } from "@/services/bibleApi";
import { useColors } from "@/hooks/useColors";

const USE_NATIVE_DRIVER = Platform.OS !== "web";

type VerseTextState = string | "loading" | "error";

interface Props {
  book: BibleBook;
  chapter: number;
  verse: number;
  visible: boolean;
  onClose: () => void;
}

const TYPE_ORDER: CrossRefType[] = [
  "fulfillment",
  "prophecy",
  "type",
  "parallel",
  "allusion",
  "theme",
];

function groupRefs(refs: CrossRef[]): { type: CrossRefType; items: CrossRef[] }[] {
  const map = new Map<CrossRefType, CrossRef[]>();
  for (const ref of refs) {
    if (!map.has(ref.type)) map.set(ref.type, []);
    map.get(ref.type)!.push(ref);
  }
  return TYPE_ORDER.filter((t) => map.has(t)).map((t) => ({ type: t, items: map.get(t)! }));
}

export default function CrossRefModal({ book, chapter, verse, visible, onClose }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { translation } = useBible();
  const slideAnim = useRef(new Animated.Value(600)).current;
  const [verseTexts, setVerseTexts] = useState<Record<string, VerseTextState>>({});
  const loadingRef = useRef<Set<string>>(new Set());

  const refs = getCrossRefs(book.id, chapter, verse);
  const groups = groupRefs(refs);

  const loadVerseText = useCallback(async (ref: CrossRef) => {
    const key = `${ref.bookId}:${ref.chapter}:${ref.verse}`;
    if (loadingRef.current.has(key)) return;
    loadingRef.current.add(key);
    setVerseTexts((prev) => ({ ...prev, [key]: "loading" }));
    try {
      const verses = await fetchChapter(ref.apiName, ref.chapter, translation);
      const found = verses.find((v) => v.verse === ref.verse);
      setVerseTexts((prev) => ({ ...prev, [key]: found?.text.trim() ?? "—" }));
    } catch {
      setVerseTexts((prev) => ({ ...prev, [key]: "error" }));
    } finally {
      loadingRef.current.delete(key);
    }
  }, [translation]);

  useEffect(() => {
    if (visible) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: USE_NATIVE_DRIVER,
        tension: 68,
        friction: 12,
      }).start();
      // Begin loading all refs in parallel
      for (const ref of refs) {
        loadVerseText(ref);
      }
    } else {
      Animated.timing(slideAnim, {
        toValue: 600,
        duration: 220,
        useNativeDriver: USE_NATIVE_DRIVER,
      }).start();
    }
  }, [visible]);

  // Reload texts when translation changes while open
  useEffect(() => {
    if (visible && refs.length > 0) {
      setVerseTexts({});
      loadingRef.current.clear();
      for (const ref of refs) {
        loadVerseText(ref);
      }
    }
  }, [translation]);

  const navigateToRef = (ref: CrossRef) => {
    Haptics.selectionAsync();
    onClose();
    // Small delay so the modal closes before navigation
    setTimeout(() => {
      const targetBook = BOOKS.find((b) => b.id === ref.bookId);
      if (!targetBook) return;
      router.push({
        pathname: "/reader",
        params: {
          bookId: String(ref.bookId),
          bookName: ref.bookName,
          chapter: String(ref.chapter),
          backLabel: "Refs",
        },
      });
    }, 280);
  };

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
          {/* Handle */}
          <View style={[styles.handle, { backgroundColor: colors.border }]} />

          {/* Header */}
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.sourceRef, { color: colors.mutedForeground }]}>
                {book.name.toUpperCase()} {chapter}:{verse}
              </Text>
              <Text style={[styles.title, { color: colors.foreground }]}>
                Cross-References
              </Text>
            </View>
            <Pressable onPress={onClose} hitSlop={12}>
              <Feather name="x" size={20} color={colors.mutedForeground} />
            </Pressable>
          </View>

          <View style={[styles.rule, { backgroundColor: colors.border }]} />

          {refs.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
                No cross-references available
              </Text>
              <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
                Cross-references are indexed for key passages. Try long-pressing
                verses in books like Genesis, Psalms, Isaiah, John, or Romans.
              </Text>
            </View>
          ) : (
            <ScrollView
              showsVerticalScrollIndicator={false}
              style={styles.list}
              contentContainerStyle={{ paddingBottom: 8 }}
            >
              {groups.map((group) => (
                <View key={group.type} style={styles.group}>
                  {/* Group label */}
                  <Text style={[styles.groupLabel, { color: colors.mutedForeground }]}>
                    {TYPE_LABELS[group.type].toUpperCase()}
                  </Text>

                  {group.items.map((ref, i) => {
                    const key = `${ref.bookId}:${ref.chapter}:${ref.verse}`;
                    const textState = verseTexts[key];
                    const isLast = i === group.items.length - 1;

                    return (
                      <React.Fragment key={key}>
                        <Pressable
                          onPress={() => navigateToRef(ref)}
                          style={({ pressed }) => [
                            styles.refItem,
                            { opacity: pressed ? 0.6 : 1 },
                          ]}
                        >
                          <View style={styles.refTop}>
                            <Text style={[styles.refLabel, { color: colors.foreground }]}>
                              {ref.bookName} {ref.chapter}:{ref.verse}
                            </Text>
                            <Feather name="arrow-right" size={13} color={colors.mutedForeground} />
                          </View>

                          {/* Verse text */}
                          {textState === "loading" || !textState ? (
                            <View style={styles.loadingRow}>
                              <ActivityIndicator size="small" color={colors.mutedForeground} />
                            </View>
                          ) : textState === "error" ? (
                            <Text style={[styles.refText, { color: colors.mutedForeground, fontStyle: "italic" }]}>
                              Unable to load verse text
                            </Text>
                          ) : (
                            <Text
                              style={[styles.refText, { color: colors.foreground }]}
                              numberOfLines={4}
                            >
                              {textState}
                            </Text>
                          )}

                          {/* Annotation note */}
                          <Text style={[styles.refNote, { color: colors.mutedForeground }]}>
                            {ref.note}
                          </Text>
                        </Pressable>

                        {!isLast && (
                          <View style={[styles.innerRule, { backgroundColor: colors.border }]} />
                        )}
                      </React.Fragment>
                    );
                  })}
                </View>
              ))}

              {/* Footer */}
              <View style={[styles.footer, { borderTopColor: colors.border }]}>
                <Text style={[styles.footerText, { color: colors.mutedForeground }]}>
                  {refs.length} {refs.length === 1 ? "reference" : "references"} · {translation.toUpperCase()} · Tap any passage to read it
                </Text>
              </View>
            </ScrollView>
          )}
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
    maxHeight: "80%",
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
    alignItems: "flex-start",
    marginBottom: 16,
    gap: 12,
  },
  sourceRef: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1.5,
    marginBottom: 3,
  },
  title: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.3,
  },
  rule: { height: StyleSheet.hairlineWidth },
  list: { marginTop: 0 },

  // Groups
  group: { marginTop: 20 },
  groupLabel: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1.5,
    marginBottom: 10,
  },

  // Ref item
  refItem: {
    paddingVertical: 12,
    gap: 6,
  },
  refTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  refLabel: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  loadingRow: { height: 22, justifyContent: "center" },
  refText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
  },
  refNote: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    fontStyle: "italic",
    lineHeight: 18,
  },
  innerRule: { height: StyleSheet.hairlineWidth },

  // Empty state
  emptyBox: { paddingVertical: 28, gap: 10 },
  emptyTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  emptyText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
  },

  // Footer
  footer: {
    marginTop: 20,
    paddingTop: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  footerText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    letterSpacing: 0.2,
  },
});
