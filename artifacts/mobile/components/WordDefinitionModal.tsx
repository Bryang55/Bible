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
            <View style={{ flex: 1 }}>
              <Text style={[styles.word, { color: colors.foreground }]}>"{word}"</Text>
              <Text style={[styles.langLine, { color: colors.mutedForeground }]}>
                {languageLabel} · Strong's Concordance
              </Text>
            </View>
            <Pressable onPress={onClose} hitSlop={12}>
              <Feather name="x" size={20} color={colors.mutedForeground} />
            </Pressable>
          </View>

          <View style={[styles.rule, { backgroundColor: colors.border }]} />

          {entry ? (
            <ScrollView showsVerticalScrollIndicator={false} style={styles.body}>
              <View style={styles.metaRow}>
                <Text style={[styles.strongNum, { color: colors.foreground }]}>{entry.number}</Text>
                <Text style={[styles.pos, { color: colors.mutedForeground }]}>{entry.pos}</Text>
              </View>
              <Text style={[styles.translit, { color: colors.foreground }]}>{entry.transliteration}</Text>
              <View style={[styles.rule, { backgroundColor: colors.border, marginTop: 16, marginBottom: 16 }]} />
              <Text style={[styles.defLabel, { color: colors.mutedForeground }]}>Definition</Text>
              <Text style={[styles.definition, { color: colors.foreground }]}>{entry.definition}</Text>
            </ScrollView>
          ) : common ? (
            <View style={styles.noEntry}>
              <Text style={[styles.noEntryTitle, { color: colors.foreground }]}>Common grammatical word</Text>
              <Text style={[styles.noEntryText, { color: colors.mutedForeground }]}>
                This word is a common article, preposition, or conjunction that appears
                thousands of times and carries basic structural meaning. Try long-pressing a
                noun, verb, or adjective for a Strong's definition.
              </Text>
            </View>
          ) : (
            <View style={styles.noEntry}>
              <Text style={[styles.noEntryTitle, { color: colors.foreground }]}>Not in dictionary</Text>
              <Text style={[styles.noEntryText, { color: colors.mutedForeground }]}>
                "{word}" isn't in the built-in Strong's index yet. Try words like{" "}
                {testament === "NT"
                  ? "God, Lord, Jesus, faith, love, grace, word, spirit, light, truth."
                  : "God, Lord, created, beginning, holy, mercy, spirit, heart, covenant."}
              </Text>
            </View>
          )}

          <View style={[styles.footer, { borderTopColor: colors.border }]}>
            <Text style={[styles.footerText, { color: colors.mutedForeground }]}>
              Strong's · {languageLabel} {testament === "NT" ? "NT" : "OT"} Lexicon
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
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderRightWidth: StyleSheet.hairlineWidth,
    paddingTop: 12,
    paddingHorizontal: 24,
    maxHeight: "70%",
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
  word: { fontSize: 24, fontFamily: "Inter_700Bold", marginBottom: 4 },
  langLine: { fontSize: 12, fontFamily: "Inter_400Regular", letterSpacing: 0.3 },
  rule: { height: StyleSheet.hairlineWidth },
  body: { marginTop: 16 },
  metaRow: { flexDirection: "row", alignItems: "baseline", gap: 12, marginBottom: 4 },
  strongNum: { fontSize: 18, fontFamily: "Inter_700Bold" },
  pos: { fontSize: 13, fontFamily: "Inter_400Regular" },
  translit: { fontSize: 16, fontFamily: "Inter_400Regular", fontStyle: "italic", marginBottom: 4 },
  defLabel: { fontSize: 10, fontFamily: "Inter_600SemiBold", letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 8 },
  definition: { fontSize: 16, fontFamily: "Inter_400Regular", lineHeight: 26, marginBottom: 16 },
  noEntry: { paddingVertical: 20, gap: 10 },
  noEntryTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  noEntryText: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 22 },
  footer: {
    paddingTop: 14,
    marginTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  footerText: { fontSize: 11, fontFamily: "Inter_400Regular" },
});
