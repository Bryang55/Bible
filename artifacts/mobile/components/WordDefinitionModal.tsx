import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect } from "react";
import {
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

import { lookupWordDefinition, isCommonWord, type StrongEntry } from "@/constants/bible";
import { useColors } from "@/hooks/useColors";

const USE_NATIVE_DRIVER = Platform.OS !== "web";

interface Props {
  word: string;
  testament: "OT" | "NT";
  visible: boolean;
  onClose: () => void;
}

export default function WordDefinitionModal({ word, testament, visible, onClose }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const slideAnim = React.useRef(new Animated.Value(400)).current;

  const entry: StrongEntry | null = lookupWordDefinition(word, testament);
  const common = isCommonWord(word);

  useEffect(() => {
    if (visible) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: USE_NATIVE_DRIVER,
        tension: 75,
        friction: 11,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 400,
        duration: 200,
        useNativeDriver: USE_NATIVE_DRIVER,
      }).start();
    }
  }, [visible, slideAnim]);

  const languageLabel = testament === "NT" ? "Greek" : "Hebrew";
  const langColor = testament === "NT" ? colors.ntColor : colors.otColor;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Animated.View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              paddingBottom: insets.bottom + 16,
              transform: [{ translateY: slideAnim }],
            },
          ]}
          onStartShouldSetResponder={() => true}
        >
          <View style={[styles.handle, { backgroundColor: colors.border }]} />

          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.wordText, { color: colors.foreground }]}>
                "{word}"
              </Text>
              <View style={[styles.langBadge, { backgroundColor: langColor + "18" }]}>
                <Text style={[styles.langLabel, { color: langColor }]}>
                  {languageLabel} • Strong's Concordance
                </Text>
              </View>
            </View>
            <Pressable onPress={onClose} style={styles.closeBtn} hitSlop={12}>
              <Feather name="x" size={20} color={colors.mutedForeground} />
            </Pressable>
          </View>

          {entry ? (
            <ScrollView showsVerticalScrollIndicator={false} style={styles.body}>
              <View style={[styles.strongCard, { backgroundColor: colors.background, borderColor: langColor + "40" }]}>
                <View style={styles.strongRow}>
                  <View>
                    <Text style={[styles.strongNum, { color: langColor }]}>
                      {entry.number}
                    </Text>
                    <Text style={[styles.translit, { color: colors.foreground }]}>
                      {entry.transliteration}
                    </Text>
                  </View>
                  <View style={[styles.posBadge, { backgroundColor: langColor + "18" }]}>
                    <Text style={[styles.posText, { color: langColor }]}>
                      {entry.pos}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <Text style={[styles.defLabel, { color: colors.mutedForeground }]}>
                DEFINITION
              </Text>
              <Text style={[styles.definition, { color: colors.foreground }]}>
                {entry.definition}
              </Text>
            </ScrollView>
          ) : common ? (
            <View style={styles.noEntry}>
              <View style={[styles.commonBadge, { backgroundColor: colors.secondary }]}>
                <Text style={[styles.commonTitle, { color: colors.foreground }]}>
                  Common {languageLabel} Word
                </Text>
              </View>
              <Text style={[styles.noEntryText, { color: colors.mutedForeground }]}>
                This is a common grammatical word (article, preposition, conjunction) that appears
                thousands of times and carries basic structural meaning in the text.
              </Text>
              <Text style={[styles.noEntrySub, { color: colors.mutedForeground }]}>
                Try long-pressing a more meaningful word like a noun, verb, or adjective.
              </Text>
            </View>
          ) : (
            <View style={styles.noEntry}>
              <View style={[styles.notFoundIcon, { backgroundColor: langColor + "15" }]}>
                <Feather name="book-open" size={28} color={langColor} />
              </View>
              <Text style={[styles.noEntryTitle, { color: colors.foreground }]}>
                Not in Current Dictionary
              </Text>
              <Text style={[styles.noEntryText, { color: colors.mutedForeground }]}>
                "{word}" is a {languageLabel} {testament === "NT" ? "New Testament" : "Old Testament"} word
                not currently in the built-in Strong's dictionary.
              </Text>
              <Text style={[styles.noEntrySub, { color: colors.mutedForeground }]}>
                Try tapping key nouns and verbs like: God, Lord, love, faith, grace,
                {testament === "NT" ? " Jesus, Christ, spirit, truth, world." : " beginning, created, holy, mercy, covenant."}
              </Text>
            </View>
          )}

          <View style={[styles.footer, { borderTopColor: colors.border }]}>
            <Feather name="book" size={11} color={colors.mutedForeground} />
            <Text style={[styles.footerText, { color: colors.mutedForeground }]}>
              Strong's Concordance • {languageLabel} {testament === "NT" ? "NT" : "OT"} Lexicon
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
    backgroundColor: "rgba(0,0,0,0.52)",
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    paddingTop: 12,
    paddingHorizontal: 20,
    maxHeight: "75%",
    ...(Platform.OS === "web"
      ? { maxWidth: 480, alignSelf: "center", width: "100%" }
      : {}),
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
    gap: 12,
  },
  wordText: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
    marginBottom: 6,
  },
  langBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  langLabel: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.4,
  },
  closeBtn: { padding: 4, marginTop: 4 },
  body: { flex: 0 },
  strongCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,
  },
  strongRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  strongNum: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    marginBottom: 3,
  },
  translit: {
    fontSize: 16,
    fontFamily: "Inter_500Medium",
    fontStyle: "italic",
  },
  posBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  posText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  divider: { height: 1, marginBottom: 14 },
  defLabel: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1.4,
    marginBottom: 8,
  },
  definition: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    lineHeight: 26,
    marginBottom: 16,
  },
  noEntry: {
    alignItems: "center",
    paddingVertical: 16,
    gap: 12,
    paddingHorizontal: 4,
  },
  commonBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  commonTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  notFoundIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  noEntryTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  noEntryText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 22,
  },
  noEntrySub: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 19,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  footerText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
});
