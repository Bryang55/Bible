import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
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

import { TRANSLATIONS, type Translation } from "@/constants/bible";
import { useBible, type FontSize } from "@/context/BibleContext";
import { useColors } from "@/hooks/useColors";

const FONT_SIZES: { label: string; value: FontSize; size: number }[] = [
  { label: "S", value: "small",   size: 13 },
  { label: "M", value: "medium",  size: 16 },
  { label: "L", value: "large",   size: 19 },
  { label: "XL", value: "xlarge", size: 22 },
];

type LangGroup = {
  key: string;
  label: string;
  flag: string;
  langs: Translation["language"][];
};

const LANG_GROUPS: LangGroup[] = [
  { key: "english",    label: "English",            flag: "🇬🇧", langs: ["english"] },
  { key: "spanish",    label: "Español",            flag: "🇪🇸", langs: ["spanish"] },
  { key: "portuguese", label: "Português",          flag: "🇧🇷", langs: ["portuguese"] },
  { key: "french",     label: "Français",           flag: "🇫🇷", langs: ["french"] },
  { key: "original",   label: "Original Languages", flag: "📜",  langs: ["greek", "hebrew"] },
];

function TranslationRow({
  t,
  isSelected,
  isLast,
  onPress,
  colors,
}: {
  t: Translation;
  isSelected: boolean;
  isLast: boolean;
  onPress: () => void;
  colors: ReturnType<typeof import("@/hooks/useColors").useColors>;
}) {
  return (
    <>
      <Pressable
        onPress={onPress}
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
        <Text style={[styles.rowShort, { color: isSelected ? colors.foreground : colors.mutedForeground,
          fontFamily: isSelected ? "Inter_600SemiBold" : "Inter_400Regular" }]}>
          {t.short}
        </Text>
        {isSelected
          ? <Feather name="check" size={15} color={colors.foreground} style={{ marginLeft: 10 }} />
          : <View style={{ width: 25 }} />
        }
      </Pressable>
      {!isLast && <View style={[styles.innerRule, { backgroundColor: colors.border }]} />}
    </>
  );
}

export default function SettingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const { translation, setTranslation, fontSize, setFontSize } = useBible();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const isDark = colorScheme === "dark";

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() => {
    const active = LANG_GROUPS.find((g) =>
      TRANSLATIONS.filter((t) => g.langs.includes(t.language)).some((t) => t.id === translation)
    );
    const initial: Record<string, boolean> = {};
    LANG_GROUPS.forEach((g) => { initial[g.key] = g.key === (active?.key ?? "english"); });
    return initial;
  });

  const toggleGroup = (key: string) => {
    Haptics.selectionAsync();
    setExpandedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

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
        { paddingTop: topPad + 20, paddingBottom: (Platform.OS === "web" ? 34 : insets.bottom) + 80 },
      ]}
    >
      <Text style={[styles.title, { color: colors.foreground }]}>Settings</Text>
      <View style={[styles.rule, { backgroundColor: colors.border }]} />

      {/* ── Translation section ── */}
      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>Translation</Text>

      {LANG_GROUPS.map((group, gi) => {
        const groupTrans = TRANSLATIONS.filter((t) => group.langs.includes(t.language));
        const isOpen = expandedGroups[group.key] ?? false;
        const activeInGroup = groupTrans.some((t) => t.id === translation);

        return (
          <View key={group.key} style={[styles.groupCard, { borderColor: colors.border, backgroundColor: colors.card }]}>
            {/* Group header (tap to expand/collapse) */}
            <Pressable
              onPress={() => toggleGroup(group.key)}
              style={({ pressed }) => [
                styles.groupHeader,
                { borderBottomColor: colors.border, borderBottomWidth: isOpen ? StyleSheet.hairlineWidth : 0 },
                { opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Text style={styles.groupFlag}>{group.flag}</Text>
              <Text style={[styles.groupLabel, { color: colors.foreground }]}>{group.label}</Text>
              {activeInGroup && !isOpen && (
                <View style={[styles.activePill, { backgroundColor: colors.accent }]}>
                  <Text style={styles.activePillText}>
                    {groupTrans.find((t) => t.id === translation)?.short}
                  </Text>
                </View>
              )}
              <Feather
                name={isOpen ? "chevron-up" : "chevron-down"}
                size={14}
                color={colors.mutedForeground}
                style={{ marginLeft: "auto" }}
              />
            </Pressable>

            {/* Expanded translation rows */}
            {isOpen && groupTrans.map((t, i) => (
              <TranslationRow
                key={t.id}
                t={t}
                isSelected={translation === t.id}
                isLast={i === groupTrans.length - 1}
                onPress={() => handleTranslation(t.id)}
                colors={colors}
              />
            ))}
          </View>
        );
      })}

      {/* ── Text size ── */}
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

      <Text
        style={[
          styles.previewText,
          {
            color: colors.mutedForeground,
            fontSize: FONT_SIZES.find((f) => f.value === fontSize)?.size ?? 16,
          },
        ]}
      >
        In the beginning God created the heavens and the earth.
      </Text>

      {/* ── Appearance ── */}
      <View style={[styles.rule, { backgroundColor: colors.border, marginTop: 28 }]} />
      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>Appearance</Text>

      <View style={styles.row}>
        <Text style={[styles.rowTitle, { color: colors.foreground }]}>
          {isDark ? "Dark mode" : "Light mode"}
        </Text>
        <Text style={[styles.rowShort, { color: colors.mutedForeground }]}>Follows system</Text>
        <View style={{ width: 25 }} />
      </View>

      {/* ── About ── */}
      <View style={[styles.rule, { backgroundColor: colors.border, marginTop: 28 }]} />
      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>About</Text>

      {[
        { label: "Books",               value: "66" },
        { label: "Languages",           value: "EN · ES · PT · FR · HEB · GRK" },
        { label: "Translations",        value: `${TRANSLATIONS.length}` },
        { label: "Strong's Concordance",value: "Included" },
      ].map((item, i, arr) => (
        <React.Fragment key={item.label}>
          <View style={styles.row}>
            <Text style={[styles.rowTitle, { color: colors.foreground }]}>{item.label}</Text>
            <Text style={[styles.rowShort, { color: colors.mutedForeground }]}>{item.value}</Text>
            <View style={{ width: 25 }} />
          </View>
          {i < arr.length - 1 && <View style={[styles.innerRule, { backgroundColor: colors.border }]} />}
        </React.Fragment>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content:   { paddingHorizontal: 24 },
  title:     { fontSize: 30, fontFamily: "Inter_700Bold", letterSpacing: -0.5, marginBottom: 16 },
  rule:      { height: StyleSheet.hairlineWidth, marginBottom: 0 },
  innerRule: { height: StyleSheet.hairlineWidth },
  sectionLabel: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    paddingTop: 16,
    paddingBottom: 10,
  },

  /* Language group cards */
  groupCard: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 8,
    marginBottom: 8,
    overflow: "hidden",
  },
  groupHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 10,
  },
  groupFlag:  { fontSize: 18 },
  groupLabel: { fontSize: 15, fontFamily: "Inter_500Medium" },
  activePill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
  },
  activePillText: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    color: "#FFF",
    letterSpacing: 0.5,
  },

  /* Translation rows inside group */
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    paddingHorizontal: 14,
  },
  rowTitle: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular" },
  rowSub:   { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  rowShort: { fontSize: 13 },

  /* Font size */
  fontRow: { flexDirection: "row", gap: 12, paddingVertical: 16 },
  fontBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderRightWidth: StyleSheet.hairlineWidth,
  },
  fontBtnText: {},
  previewText: { fontFamily: "Inter_400Regular", lineHeight: 28, paddingBottom: 4 },
});
