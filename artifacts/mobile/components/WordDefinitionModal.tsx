import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect } from "react";
import {
  Animated,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { lookupWordDefinition, type StrongEntry } from "@/constants/bible";
import { useColors } from "@/hooks/useColors";

interface Props {
  word: string;
  testament: "OT" | "NT";
  visible: boolean;
  onClose: () => void;
}

export default function WordDefinitionModal({ word, testament, visible, onClose }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const slideAnim = React.useRef(new Animated.Value(300)).current;

  const entry: StrongEntry | null = lookupWordDefinition(word, testament);

  useEffect(() => {
    if (visible) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 80,
        friction: 12,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 300,
        duration: 220,
        useNativeDriver: true,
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
        >
          <View style={[styles.handle, { backgroundColor: colors.border }]} />

          <View style={styles.header}>
            <View>
              <Text style={[styles.wordText, { color: colors.foreground }]}>
                "{word}"
              </Text>
              <View style={[styles.langBadge, { backgroundColor: langColor + "20" }]}>
                <Text style={[styles.langLabel, { color: langColor }]}>
                  {languageLabel} Origin
                </Text>
              </View>
            </View>
            <Pressable onPress={onClose} style={styles.closeBtn} hitSlop={12}>
              <Feather name="x" size={20} color={colors.mutedForeground} />
            </Pressable>
          </View>

          {entry ? (
            <View style={styles.body}>
              <View style={[styles.strongRow, { backgroundColor: colors.secondary }]}>
                <View>
                  <Text style={[styles.strongNum, { color: colors.primary }]}>
                    {entry.number}
                  </Text>
                  <Text style={[styles.translit, { color: colors.foreground }]}>
                    {entry.transliteration}
                  </Text>
                </View>
                <View style={[styles.posBadge, { backgroundColor: colors.accent + "30" }]}>
                  <Text style={[styles.posText, { color: colors.accent }]}>
                    {entry.pos}
                  </Text>
                </View>
              </View>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <Text style={[styles.defLabel, { color: colors.mutedForeground }]}>
                DEFINITION
              </Text>
              <Text style={[styles.definition, { color: colors.foreground }]}>
                {entry.definition}
              </Text>
            </View>
          ) : (
            <View style={styles.noEntry}>
              <Feather name="book-open" size={32} color={colors.mutedForeground} />
              <Text style={[styles.noEntryTitle, { color: colors.foreground }]}>
                Word Not Found
              </Text>
              <Text style={[styles.noEntryText, { color: colors.mutedForeground }]}>
                Strong's definition for "{word}" is not available in the current dictionary.
              </Text>
            </View>
          )}

          <View style={[styles.footer, { borderTopColor: colors.border }]}>
            <Feather name="book" size={12} color={colors.mutedForeground} />
            <Text style={[styles.footerText, { color: colors.mutedForeground }]}>
              Strong's Concordance • {languageLabel} Dictionary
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
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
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
  wordText: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    marginBottom: 6,
  },
  langBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  langLabel: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  closeBtn: {
    padding: 4,
  },
  body: {
    gap: 12,
  },
  strongRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    borderRadius: 12,
  },
  strongNum: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    marginBottom: 2,
  },
  translit: {
    fontSize: 15,
    fontFamily: "Inter_500Medium",
    fontStyle: "italic",
  },
  posBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  posText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  divider: {
    height: 1,
  },
  defLabel: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1.2,
  },
  definition: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    lineHeight: 24,
  },
  noEntry: {
    alignItems: "center",
    paddingVertical: 24,
    gap: 8,
  },
  noEntryTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  noEntryText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 20,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  footerText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
});
