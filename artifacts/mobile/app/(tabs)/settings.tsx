import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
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
      contentContainerStyle={[styles.content, { paddingTop: topPad + 20, paddingBottom: (Platform.OS === "web" ? 34 : insets.bottom) + 80 }]}
    >
      <Text style={[styles.title, { color: colors.foreground }]}>Settings</Text>
      <View style={[styles.rule, { backgroundColor: colors.border }]} />

      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>Translation</Text>

      {TRANSLATIONS.map((t, i) => {
        const isSelected = translation === t.id;
        const isLast = i === TRANSLATIONS.length - 1;
        return (
          <React.Fragment key={t.id}>
            <Pressable
              onPress={() => handleTranslation(t.id)}
              style={({ pressed }) => [styles.row, { opacity: pressed ? 0.5 : 1 }]}
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.rowTitle, { color: colors.foreground }]}>{t.name}</Text>
                {t.isOriginal && (
                  <Text style={[styles.rowSub, { color: colors.mutedForeground }]}>
                    {t.language === "hebrew" ? "Hebrew" : "Greek"} original manuscript
                  </Text>
                )}
              </View>
              <Text style={[styles.rowRight, { color: colors.mutedForeground }]}>{t.short}</Text>
              {isSelected && <Feather name="check" size={16} color={colors.foreground} style={{ marginLeft: 10 }} />}
            </Pressable>
            {!isLast && <View style={[styles.innerRule, { backgroundColor: colors.border }]} />}
          </React.Fragment>
        );
      })}

      <View style={[styles.rule, { backgroundColor: colors.border, marginTop: 28 }]} />
      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>Text Size</Text>

      <View style={styles.fontRow}>
        {FONT_SIZES.map((f) => {
          const isSelected = fontSize === f.value;
          return (
            <Pressable
              key={f.value}
              onPress={() => handleFontSize(f.value)}
              style={[
                styles.fontBtn,
                {
                  borderColor: isSelected ? colors.foreground : colors.border,
                  borderBottomWidth: isSelected ? 2 : StyleSheet.hairlineWidth,
                },
              ]}
            >
              <Text
                style={[
                  styles.fontBtnText,
                  {
                    color: isSelected ? colors.foreground : colors.mutedForeground,
                    fontSize: f.size,
                    fontFamily: isSelected ? "Inter_600SemiBold" : "Inter_400Regular",
                  },
                ]}
              >
                {f.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={[styles.previewText, { color: colors.mutedForeground, fontSize: FONT_SIZES.find(f => f.value === fontSize)?.size ?? 16 }]}>
        In the beginning God created the heavens and the earth.
      </Text>

      <View style={[styles.rule, { backgroundColor: colors.border, marginTop: 28 }]} />
      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>Appearance</Text>

      <View style={styles.row}>
        <Text style={[styles.rowTitle, { color: colors.foreground }]}>
          {isDark ? "Dark mode" : "Light mode"}
        </Text>
        <Text style={[styles.rowRight, { color: colors.mutedForeground }]}>
          Follows system
        </Text>
      </View>

      <View style={[styles.rule, { backgroundColor: colors.border, marginTop: 28 }]} />
      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>About</Text>

      {[
        { label: "Books", value: "66" },
        { label: "Languages", value: "Hebrew · Greek · English · LXX" },
        { label: "Strong's Concordance", value: "Included" },
      ].map((item, i, arr) => (
        <React.Fragment key={item.label}>
          <View style={styles.row}>
            <Text style={[styles.rowTitle, { color: colors.foreground }]}>{item.label}</Text>
            <Text style={[styles.rowRight, { color: colors.mutedForeground }]}>{item.value}</Text>
          </View>
          {i < arr.length - 1 && <View style={[styles.innerRule, { backgroundColor: colors.border }]} />}
        </React.Fragment>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 24 },
  title: { fontSize: 30, fontFamily: "Inter_700Bold", letterSpacing: -0.5, marginBottom: 16 },
  rule: { height: StyleSheet.hairlineWidth, marginBottom: 0 },
  innerRule: { height: StyleSheet.hairlineWidth, marginLeft: 0 },
  sectionLabel: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    paddingTop: 16,
    paddingBottom: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },
  rowTitle: { flex: 1, fontSize: 15, fontFamily: "Inter_400Regular" },
  rowSub: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  rowRight: { fontSize: 13, fontFamily: "Inter_400Regular" },
  fontRow: {
    flexDirection: "row",
    gap: 12,
    paddingVertical: 16,
  },
  fontBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderRightWidth: StyleSheet.hairlineWidth,
  },
  fontBtnText: {},
  previewText: {
    fontFamily: "Inter_400Regular",
    lineHeight: 28,
    paddingBottom: 4,
  },
});
