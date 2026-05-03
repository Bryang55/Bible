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

// ── User Guide data ────────────────────────────────────────────────────────────
type FeatherName = React.ComponentProps<typeof Feather>["name"];

interface GuideTip {
  icon: FeatherName;
  text: string;
}
interface GuideSection {
  key: string;
  icon: FeatherName;
  title: string;
  tips: GuideTip[];
}

const GUIDE_SECTIONS: GuideSection[] = [
  {
    key: "reading",
    icon: "book",
    title: "Reading the Bible",
    tips: [
      { icon: "chevrons-right", text: "Swipe left or right anywhere on the page to move between chapters." },
      { icon: "map-pin",        text: "Tap the book title or chapter number at the top to jump to any book or chapter." },
      { icon: "arrow-left",     text: "If you navigated here from a link, a back chip (← Book) appears above the nav bar — tap it to return." },
      { icon: "moon",           text: "Dark and light mode follow your device's system setting automatically." },
    ],
  },
  {
    key: "verse-tools",
    icon: "zap",
    title: "Verse Actions",
    tips: [
      { icon: "mouse-pointer",  text: "Tap any verse to expand its action bar." },
      { icon: "bookmark",       text: "Bookmark — saves the verse to your Bookmarks tab." },
      { icon: "edit-2",         text: "Highlight — mark the verse in one of 5 colors. Tap the same color again to remove it." },
      { icon: "tag",            text: "Tag — add the verse to a named Collection (or create a new one)." },
      { icon: "globe",          text: "Languages — shows the verse in the original Hebrew or Greek with grammatical parsing." },
      { icon: "git-branch",     text: "Refs — opens cross-references to related passages." },
      { icon: "play-circle",    text: "Watch — opens a YouTube video relevant to the passage." },
      { icon: "book-open",      text: "Journal — opens a new journal entry pre-filled with that verse reference." },
    ],
  },
  {
    key: "word-study",
    icon: "underline",
    title: "Word Study & Strong's Concordance",
    tips: [
      { icon: "underline",  text: "Words underlined in teal have a Strong's definition. Tap the word to read it." },
      { icon: "clock",      text: "Long-press any word (hold ~0.4 s) to look up its Strong's number, Greek or Hebrew root, and short gloss." },
      { icon: "globe",      text: "Tap Languages in the verse action bar to view the full verse in the original language with an interlinear word-by-word breakdown." },
    ],
  },
  {
    key: "parallel",
    icon: "columns",
    title: "Parallel Translation View",
    tips: [
      { icon: "columns",    text: "Tap the columns icon in the reader toolbar to enter Parallel mode — two translations side by side." },
      { icon: "refresh-cw", text: "Tap the swap icon to exchange which translation appears on which side." },
      { icon: "droplet",    text: "In parallel mode, tap a verse row to highlight it or view cross-references." },
      { icon: "x",          text: "Tap the columns icon again to return to single-column reading." },
    ],
  },
  {
    key: "library",
    icon: "bookmark",
    title: "Bookmarks, Highlights & Collections",
    tips: [
      { icon: "bookmark",   text: "Bookmarks tab — all saved verses grouped by book. Swipe a verse left to remove it." },
      { icon: "edit-2",     text: "Highlights segment — all colored verses, filterable by color chip." },
      { icon: "tag",        text: "Collections segment — named groups of verses you've tagged. Tap a verse to open it." },
      { icon: "search",     text: "Use the search bar at the top of Collections to filter verses across all your groups at once." },
      { icon: "trash-2",    text: "Long-press a collection name to delete it (all its verses are untagged, not deleted)." },
    ],
  },
  {
    key: "journal",
    icon: "book-open",
    title: "Journal",
    tips: [
      { icon: "plus",           text: "Tap New Entry in the Journal tab to write a reflection, prayer, or study note." },
      { icon: "zap",            text: "Tap the Journal action on any verse in the reader to open an entry pre-linked to that passage." },
      { icon: "save",           text: "Entries auto-save as you type — no Save button needed. 'Saved' appears briefly in the header." },
      { icon: "external-link",  text: "Tap the verse chip on a journal card to jump back to that chapter in the reader." },
      { icon: "trash-2",        text: "Open an entry and tap the trash icon (top left) to permanently delete it." },
      { icon: "search",         text: "The search bar in the Journal tab searches titles, body text, and verse references." },
    ],
  },
  {
    key: "search",
    icon: "search",
    title: "Search",
    tips: [
      { icon: "search",       text: "Type any word or phrase in the Search tab to find matching verses across the entire Bible." },
      { icon: "mouse-pointer",text: "Tap any result to open that chapter in the reader, scrolled to the matching verse." },
      { icon: "filter",       text: "Results show book, chapter, and verse number alongside the matching text." },
    ],
  },
  {
    key: "translations",
    icon: "globe",
    title: "Translations & Languages",
    tips: [
      { icon: "flag",       text: "English: KJV, WEB, ASV, NIV, NRSV, ESV" },
      { icon: "flag",       text: "Spanish: RVR60, NVI  ·  Portuguese: ACF, ARC  ·  French: LSG, NEG" },
      { icon: "book",       text: "Original languages: Hebrew OT (BHS), Greek NT (SBLGNT), Greek OT (LXX)" },
      { icon: "refresh-cw", text: "Change your default translation in the Translation section above. The reader remembers your choice." },
    ],
  },
];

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

  const [expandedGuide, setExpandedGuide] = useState<Record<string, boolean>>({});

  const toggleGuide = (key: string) => {
    Haptics.selectionAsync();
    setExpandedGuide((prev) => ({ ...prev, [key]: !prev[key] }));
  };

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
      {/* ── User Guide ── */}
      <View style={[styles.rule, { backgroundColor: colors.border, marginTop: 28 }]} />
      <View style={styles.guideLabelRow}>
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground, paddingTop: 0 }]}>User Guide</Text>
        <View style={[styles.guideBadge, { backgroundColor: colors.accent + "20" }]}>
          <Feather name="help-circle" size={11} color={colors.accent} />
          <Text style={[styles.guideBadgeText, { color: colors.accent }]}>How to use every feature</Text>
        </View>
      </View>

      {GUIDE_SECTIONS.map((section) => {
        const isOpen = expandedGuide[section.key] ?? false;
        return (
          <View key={section.key} style={[styles.guideCard, { borderColor: colors.border, backgroundColor: colors.card }]}>
            <Pressable
              onPress={() => toggleGuide(section.key)}
              style={({ pressed }) => [
                styles.guideHeader,
                { borderBottomColor: colors.border, borderBottomWidth: isOpen ? StyleSheet.hairlineWidth : 0 },
                { opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <View style={[styles.guideIconWrap, { backgroundColor: colors.muted }]}>
                <Feather name={section.icon} size={14} color={colors.foreground} />
              </View>
              <Text style={[styles.guideTitle, { color: colors.foreground }]}>{section.title}</Text>
              <Feather
                name={isOpen ? "chevron-up" : "chevron-down"}
                size={14}
                color={colors.mutedForeground}
                style={{ marginLeft: "auto" }}
              />
            </Pressable>

            {isOpen && (
              <View style={styles.guideTips}>
                {section.tips.map((tip, i) => (
                  <React.Fragment key={i}>
                    <View style={styles.guideTipRow}>
                      <View style={[styles.guideTipIcon, { backgroundColor: colors.muted }]}>
                        <Feather name={tip.icon} size={11} color={colors.mutedForeground} />
                      </View>
                      <Text style={[styles.guideTipText, { color: colors.foreground }]}>{tip.text}</Text>
                    </View>
                    {i < section.tips.length - 1 && (
                      <View style={[styles.innerRule, { backgroundColor: colors.border, marginLeft: 46 }]} />
                    )}
                  </React.Fragment>
                ))}
              </View>
            )}
          </View>
        );
      })}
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

  /* User Guide */
  guideLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingTop: 16,
    paddingBottom: 10,
  },
  guideBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  guideBadgeText: {
    fontSize: 10,
    fontFamily: "Inter_500Medium",
    letterSpacing: 0.2,
  },
  guideCard: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 8,
    marginBottom: 8,
    overflow: "hidden",
  },
  guideHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 10,
  },
  guideIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  guideTitle: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    flex: 1,
  },
  guideTips: {
    paddingTop: 4,
    paddingBottom: 4,
  },
  guideTipRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 11,
    gap: 12,
  },
  guideTipIcon: {
    width: 22,
    height: 22,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
    flexShrink: 0,
  },
  guideTipText: {
    flex: 1,
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
  },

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
