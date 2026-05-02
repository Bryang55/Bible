import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { TRANSLATIONS } from "@/constants/bible";
import { useBible, type FontSize } from "@/context/BibleContext";
import { useColors } from "@/hooks/useColors";

const FONT_SIZES: { label: string; value: FontSize; size: number }[] = [
  { label: "S", value: "small", size: 13 },
  { label: "M", value: "medium", size: 16 },
  { label: "L", value: "large", size: 19 },
  { label: "XL", value: "xlarge", size: 22 },
];

export default function SettingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const { translation, setTranslation, fontSize, setFontSize } = useBible();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const isDark = colorScheme === "dark";

  const handleTranslation = (id: string) => {
    Haptics.selectionAsync();
    setTranslation(id);
  };

  const handleFontSize = (s: FontSize) => {
    Haptics.selectionAsync();
    setFontSize(s);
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
    >
      <Text style={[styles.title, { color: colors.foreground }]}>Settings</Text>

      <View style={styles.section}>
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          DEFAULT TRANSLATION
        </Text>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {TRANSLATIONS.map((t, i) => {
            const isSelected = translation === t.id;
            const isLast = i === TRANSLATIONS.length - 1;
            const langColor =
              t.isOriginal
                ? t.language === "hebrew"
                  ? colors.otColor
                  : colors.ntColor
                : colors.primary;
            return (
              <React.Fragment key={t.id}>
                <Pressable
                  onPress={() => handleTranslation(t.id)}
                  style={({ pressed }) => [
                    styles.translationRow,
                    { opacity: pressed ? 0.7 : 1 },
                  ]}
                >
                  <View style={styles.translationLeft}>
                    <View
                      style={[
                        styles.translationBadge,
                        { backgroundColor: langColor + "20" },
                      ]}
                    >
                      <Text style={[styles.translationShort, { color: langColor }]}>
                        {t.short}
                      </Text>
                    </View>
                    <View>
                      <Text style={[styles.translationName, { color: colors.foreground }]}>
                        {t.name}
                      </Text>
                      {t.isOriginal && (
                        <Text style={[styles.originalNote, { color: colors.mutedForeground }]}>
                          Original Manuscript •{" "}
                          {t.language === "hebrew" ? "Hebrew" : "Greek"}
                        </Text>
                      )}
                    </View>
                  </View>
                  {isSelected && (
                    <Feather name="check" size={18} color={colors.primary} />
                  )}
                </Pressable>
                {!isLast && (
                  <View style={[styles.divider, { backgroundColor: colors.border }]} />
                )}
              </React.Fragment>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          FONT SIZE
        </Text>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.fontSizeRow}>
            {FONT_SIZES.map((f) => {
              const isSelected = fontSize === f.value;
              return (
                <Pressable
                  key={f.value}
                  onPress={() => handleFontSize(f.value)}
                  style={[
                    styles.fontSizeBtn,
                    {
                      backgroundColor: isSelected ? colors.primary : colors.secondary,
                      borderColor: isSelected ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.fontSizeBtnText,
                      {
                        color: isSelected ? colors.primaryForeground : colors.foreground,
                        fontSize: f.size,
                      },
                    ]}
                  >
                    {f.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.previewRow}>
            <Text style={[styles.previewLabel, { color: colors.mutedForeground }]}>
              Preview
            </Text>
            <Text
              style={[
                styles.previewText,
                {
                  color: colors.foreground,
                  fontSize:
                    FONT_SIZES.find((f) => f.value === fontSize)?.size || 16,
                },
              ]}
            >
              In the beginning God created...
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          APPEARANCE
        </Text>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.appearanceRow}>
            <View style={styles.appearanceLeft}>
              <Feather
                name={isDark ? "moon" : "sun"}
                size={20}
                color={colors.accent}
              />
              <View>
                <Text style={[styles.appearanceName, { color: colors.foreground }]}>
                  {isDark ? "Dark Mode" : "Light Mode"}
                </Text>
                <Text style={[styles.appearanceNote, { color: colors.mutedForeground }]}>
                  Follows your device theme
                </Text>
              </View>
            </View>
            <View
              style={[
                styles.themePill,
                { backgroundColor: isDark ? "#1E2D3D" : "#FFF3CD" },
              ]}
            >
              <Text
                style={[
                  styles.themePillText,
                  { color: isDark ? "#80A8E8" : "#8B6914" },
                ]}
              >
                {isDark ? "Dark" : "Light"}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          ABOUT
        </Text>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {[
            { icon: "book", label: "Books", value: "66 Books" },
            { icon: "globe", label: "Languages", value: "Hebrew, Greek, English, LXX" },
            { icon: "star", label: "Strong's Dictionary", value: "Included" },
          ].map((item, i, arr) => (
            <React.Fragment key={item.label}>
              <View style={styles.infoRow}>
                <Feather name={item.icon as any} size={16} color={colors.accent} />
                <Text style={[styles.infoLabel, { color: colors.foreground }]}>
                  {item.label}
                </Text>
                <Text style={[styles.infoValue, { color: colors.mutedForeground }]}>
                  {item.value}
                </Text>
              </View>
              {i < arr.length - 1 && (
                <View style={[styles.divider, { backgroundColor: colors.border }]} />
              )}
            </React.Fragment>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 0 },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", marginBottom: 24 },
  section: { marginBottom: 24 },
  sectionLabel: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1.2,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
  },
  translationRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  translationLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  translationBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    minWidth: 48,
    alignItems: "center",
  },
  translationShort: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
  },
  translationName: {
    fontSize: 15,
    fontFamily: "Inter_500Medium",
  },
  originalNote: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 1,
  },
  divider: { height: 1, marginHorizontal: 16 },
  fontSizeRow: {
    flexDirection: "row",
    gap: 10,
    padding: 16,
  },
  fontSizeBtn: {
    flex: 1,
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  fontSizeBtnText: {
    fontFamily: "Inter_700Bold",
  },
  previewRow: { padding: 16, gap: 6 },
  previewLabel: { fontSize: 11, fontFamily: "Inter_500Medium", letterSpacing: 0.5 },
  previewText: { fontFamily: "Inter_400Regular", lineHeight: 28 },
  appearanceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  appearanceLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  appearanceName: { fontSize: 15, fontFamily: "Inter_500Medium" },
  appearanceNote: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 1 },
  themePill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  themePillText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  infoLabel: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium" },
  infoValue: { fontSize: 13, fontFamily: "Inter_400Regular" },
});
