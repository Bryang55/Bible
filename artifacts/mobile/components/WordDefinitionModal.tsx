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

import { getBookByName, lookupWordDefinition, type StrongEntry } from "@/constants/bible";
import { getRichEntry, type RichEntry } from "@/constants/richLexicon";
import { useColors } from "@/hooks/useColors";

// ── Ref parser ─────────────────────────────────────────────────────────────

const BOOK_ALIASES: Record<string, string> = {
  "gen":"genesis","exo":"exodus","exod":"exodus","lev":"leviticus","num":"numbers",
  "deut":"deuteronomy","josh":"joshua","jdg":"judges","rut":"ruth",
  "1 sam":"1 samuel","2 sam":"2 samuel","1 kgs":"1 kings","2 kgs":"2 kings",
  "1 chr":"1 chronicles","2 chr":"2 chronicles","neh":"nehemiah","ps":"psalms",
  "psa":"psalms","prov":"proverbs","ecc":"ecclesiastes","song":"song of solomon",
  "isa":"isaiah","jer":"jeremiah","lam":"lamentations","ezek":"ezekiel",
  "dan":"daniel","hos":"hosea","mic":"micah","nah":"nahum","hab":"habakkuk",
  "zech":"zechariah","mal":"malachi",
  "matt":"matthew","mar":"mark","rom":"romans",
  "1 cor":"1 corinthians","2 cor":"2 corinthians","gal":"galatians",
  "eph":"ephesians","phil":"philippians","col":"colossians",
  "1 thess":"1 thessalonians","2 thess":"2 thessalonians",
  "1 tim":"1 timothy","2 tim":"2 timothy","tit":"titus",
  "heb":"hebrews","jas":"james","1 pet":"1 peter","2 pet":"2 peter",
  "1 jn":"1 john","2 jn":"2 john","3 jn":"3 john","jud":"jude","rev":"revelation",
};

function parseVerseRef(ref: string): { bookId: number; bookName: string; chapter: number } | null {
  const m = ref.match(/^((?:\d\s)?[A-Za-z]+(?:\s+[A-Za-z]+)?)\s+(\d+)/);
  if (!m) return null;
  const rawBook = m[1].trim();
  const chapter = parseInt(m[2], 10);
  const apiName = BOOK_ALIASES[rawBook.toLowerCase()];
  const book = getBookByName(apiName ?? rawBook);
  if (!book) return null;
  return { bookId: book.id, bookName: book.name, chapter };
}

type ColorsType = ReturnType<typeof useColors>;

const USE_NATIVE_DRIVER = Platform.OS !== "web";

interface Props {
  word: string;
  testament: "OT" | "NT";
  translation: string;
  visible: boolean;
  onClose: () => void;
  onNavigate?: (bookId: number, bookName: string, chapter: number) => void;
}

function getLang(translation: string): "es" | "pt" | "fr" | "en" {
  if (["rvr60", "rvr1960", "nvi"].includes(translation.toLowerCase())) return "es";
  if (["acf", "arc"].includes(translation.toLowerCase())) return "pt";
  if (["lsg", "neg", "neg1979"].includes(translation.toLowerCase())) return "fr";
  return "en";
}

function SectionLabel({ label, colors }: { label: string; colors: ColorsType }) {
  return (
    <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
      {label}
    </Text>
  );
}

function HairlineRule({ colors }: { colors: ColorsType }) {
  return <View style={[styles.rule, { backgroundColor: colors.border }]} />;
}

// ── Rich entry renderer ────────────────────────────────────────────────────

function RichContent({ rich, basic, lang, colors, onNavigate, onClose }: {
  rich: RichEntry;
  basic: StrongEntry | null;
  lang: "en" | "es" | "pt" | "fr";
  colors: ColorsType;
  onNavigate?: (bookId: number, bookName: string, chapter: number) => void;
  onClose: () => void;
}) {
  const localDefs: string[] | undefined = lang === "es" ? rich.es : lang === "pt" ? rich.pt : lang === "fr" ? rich.fr : undefined;
  const useDefs = (localDefs && localDefs.length > 0) ? localDefs : rich.meanings;
  const langLabel = { en: "English", es: "Español", pt: "Português", fr: "Français" }[lang];

  return (
    <>
      {/* ── Original script + badge row ── */}
      <View style={styles.scriptRow}>
        <Text style={[styles.originalScript, { color: colors.foreground }]}>
          {rich.script}
        </Text>
        <View style={[styles.badge, { borderColor: colors.border }]}>
          <Text style={[styles.badgeText, { color: colors.mutedForeground }]}>
            {rich.strongs}
          </Text>
        </View>
      </View>

      {/* ── Transliteration + pronunciation ── */}
      <Text style={[styles.translit, { color: colors.mutedForeground }]}>
        {rich.transliteration}
        {rich.pronunciation ? `  ·  /${rich.pronunciation}/` : ""}
      </Text>

      {/* ── Meta: POS + language ── */}
      <Text style={[styles.posMeta, { color: colors.mutedForeground }]}>
        {rich.pos}  ·  {rich.language}
      </Text>

      <HairlineRule colors={colors} />

      {/* ── Root breakdown ── */}
      {rich.root && (
        <View style={styles.section}>
          <SectionLabel label="ROOT WORD" colors={colors} />
          <View style={[styles.rootBox, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
            <Text style={[styles.rootScript, { color: colors.accent }]}>{rich.root}</Text>
            {rich.rootMeaning && (
              <Text style={[styles.rootMeaning, { color: colors.foreground }]}>
                {rich.rootMeaning}
              </Text>
            )}
          </View>
        </View>
      )}

      {/* ── Definitions ── */}
      <View style={styles.section}>
        <SectionLabel
          label={lang !== "en" ? `DEFINITIONS  ·  ${langLabel.toUpperCase()}` : "DEFINITIONS"}
          colors={colors}
        />
        {useDefs.map((def, i) => (
          <View key={i} style={styles.defRow}>
            <Text style={[styles.defNum, { color: colors.accent }]}>{i + 1}</Text>
            <Text style={[styles.defText, { color: colors.foreground }]}>{def}</Text>
          </View>
        ))}
      </View>

      <HairlineRule colors={colors} />

      {/* ── Etymology ── */}
      <View style={styles.section}>
        <SectionLabel label="ETYMOLOGY & HISTORY" colors={colors} />
        <Text style={[styles.etym, { color: colors.foreground }]}>{rich.etymology}</Text>
      </View>

      <HairlineRule colors={colors} />

      {/* ── Usage in Scripture ── */}
      <View style={styles.section}>
        <SectionLabel label="USAGE IN SCRIPTURE" colors={colors} />
        <Text style={[styles.usage, { color: colors.foreground }]}>{rich.usageNote}</Text>
      </View>

      {/* ── Related words ── */}
      {rich.related && (
        <>
          <HairlineRule colors={colors} />
          <View style={styles.section}>
            <SectionLabel label="RELATED WORDS" colors={colors} />
            <Text style={[styles.related, { color: colors.mutedForeground }]}>{rich.related}</Text>
          </View>
        </>
      )}

      {/* ── Key Passages ── */}
      {rich.keyVerses && rich.keyVerses.length > 0 && (
        <>
          <HairlineRule colors={colors} />
          <View style={styles.section}>
            <SectionLabel label="KEY PASSAGES" colors={colors} />
            {rich.keyVerses.map((kv, i) => {
              const dest = parseVerseRef(kv.ref);
              const tappable = !!(dest && onNavigate);
              return (
                <Pressable
                  key={i}
                  onPress={() => {
                    if (!tappable) return;
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    onClose();
                    onNavigate!(dest!.bookId, dest!.bookName, dest!.chapter);
                  }}
                  style={({ pressed }) => [
                    styles.verseCard,
                    { borderLeftColor: colors.accent, backgroundColor: colors.secondary },
                    pressed && tappable && { opacity: 0.65 },
                  ]}
                >
                  <View style={styles.verseRefRow}>
                    <Text style={[styles.verseRef, { color: colors.accent }]}>{kv.ref}</Text>
                    {tappable && <Feather name="arrow-right" size={11} color={colors.accent} />}
                  </View>
                  <Text style={[styles.verseText, { color: colors.foreground }]}>{kv.text}</Text>
                </Pressable>
              );
            })}
          </View>
        </>
      )}

      {/* ── English definitions side-by-side if currently showing non-English ── */}
      {lang !== "en" && rich.meanings.length > 0 && (
        <>
          <HairlineRule colors={colors} />
          <View style={styles.section}>
            <SectionLabel label="ENGLISH DEFINITIONS" colors={colors} />
            {rich.meanings.map((def, i) => (
              <View key={i} style={styles.defRow}>
                <Text style={[styles.defNum, { color: colors.mutedForeground }]}>{i + 1}</Text>
                <Text style={[styles.defTextMuted, { color: colors.mutedForeground }]}>{def}</Text>
              </View>
            ))}
          </View>
        </>
      )}
    </>
  );
}

// ── Basic (non-rich) entry renderer ───────────────────────────────────────

function BasicContent({ entry, testament, colors }: {
  entry: StrongEntry;
  testament: "OT" | "NT";
  colors: ColorsType;
}) {
  const languageLabel = testament === "NT" ? "Greek" : "Hebrew";
  // Parse semicolons into multiple senses
  const senses = entry.definition.split(";").map(s => s.trim()).filter(Boolean);

  return (
    <>
      {/* ── Meta row ── */}
      <View style={styles.metaRowBasic}>
        <View style={[styles.badge, { borderColor: colors.border }]}>
          <Text style={[styles.badgeText, { color: colors.mutedForeground }]}>{entry.number}</Text>
        </View>
        <Text style={[styles.posBasic, { color: colors.mutedForeground }]}>{entry.pos}  ·  {languageLabel}</Text>
      </View>

      <Text style={[styles.translitBasic, { color: colors.foreground }]}>{entry.transliteration}</Text>

      <HairlineRule colors={colors} />

      {/* ── Definitions ── */}
      <View style={styles.section}>
        <SectionLabel label="DEFINITIONS" colors={colors} />
        {senses.map((sense, i) => (
          <View key={i} style={styles.defRow}>
            <Text style={[styles.defNum, { color: colors.accent }]}>{i + 1}</Text>
            <Text style={[styles.defText, { color: colors.foreground }]}>{sense}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.noRichNotice, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
        <Feather name="book-open" size={13} color={colors.mutedForeground} />
        <Text style={[styles.noRichText, { color: colors.mutedForeground }]}>
          Extended etymology available for key theological terms
        </Text>
      </View>
    </>
  );
}

// ── Main modal ─────────────────────────────────────────────────────────────

export default function WordDefinitionModal({ word, testament, translation, visible, onClose, onNavigate }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const slideAnim = React.useRef(new Animated.Value(600)).current;
  const lang = getLang(translation);

  const rich: RichEntry | null = getRichEntry(word, testament);
  const basic: StrongEntry | null = lookupWordDefinition(word, testament);
  const languageLabel = testament === "NT" ? "Greek" : "Hebrew";
  const langLabel = { en: "English", es: "Español", pt: "Português", fr: "Français" }[lang];

  useEffect(() => {
    if (visible) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: USE_NATIVE_DRIVER,
        tension: 65,
        friction: 10,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 600,
        duration: 220,
        useNativeDriver: USE_NATIVE_DRIVER,
      }).start();
    }
  }, [visible, slideAnim]);

  const hasContent = rich !== null || basic !== null;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Animated.View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.background,
              borderColor: colors.border,
              paddingBottom: insets.bottom + 16,
              transform: [{ translateY: slideAnim }],
            },
          ]}
          onStartShouldSetResponder={() => true}
        >
          {/* ── Drag handle ── */}
          <View style={[styles.handle, { backgroundColor: colors.border }]} />

          {/* ── Header ── */}
          <View style={styles.header}>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={[styles.wordTitle, { color: colors.foreground }]}>"{word}"</Text>
              <Text style={[styles.langLine, { color: colors.mutedForeground }]}>
                {languageLabel} · Strong's Concordance
                {lang !== "en" ? `  ·  ${langLabel}` : ""}
              </Text>
            </View>
            <Pressable onPress={onClose} hitSlop={14} style={styles.closeBtn}>
              <Feather name="x" size={18} color={colors.mutedForeground} />
            </Pressable>
          </View>

          <HairlineRule colors={colors} />

          {/* ── Body ── */}
          {hasContent ? (
            <ScrollView
              showsVerticalScrollIndicator={false}
              style={styles.body}
              contentContainerStyle={styles.bodyContent}
            >
              {rich ? (
                <RichContent rich={rich} basic={basic} lang={lang} colors={colors} onNavigate={onNavigate} onClose={onClose} />
              ) : (
                <BasicContent entry={basic!} testament={testament} colors={colors} />
              )}
              {/* bottom spacer */}
              <View style={{ height: 20 }} />
            </ScrollView>
          ) : (
            <View style={styles.noEntry}>
              <Feather name="search" size={28} color={colors.mutedForeground} style={{ marginBottom: 12 }} />
              <Text style={[styles.noEntryTitle, { color: colors.foreground }]}>Not in dictionary</Text>
              <Text style={[styles.noEntryText, { color: colors.mutedForeground }]}>
                "{word}" isn't in the built-in Strong's index yet.{"\n"}Try long-pressing nouns, verbs, or adjectives for definitions.
              </Text>
            </View>
          )}

          {/* ── Footer ── */}
          <View style={[styles.footer, { borderTopColor: colors.border }]}>
            <Text style={[styles.footerText, { color: colors.mutedForeground }]}>
              Strong's · {languageLabel} {testament} Lexicon
              {rich ? "  ·  Extended Scholarly Edition" : ""}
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
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderRightWidth: StyleSheet.hairlineWidth,
    paddingTop: 12,
    paddingHorizontal: 24,
    maxHeight: "88%",
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
    ...(Platform.OS === "web" ? { maxWidth: 520, alignSelf: "center", width: "100%" } : {}),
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
    marginBottom: 14,
    gap: 12,
  },
  wordTitle: {
    fontSize: 22,
    fontFamily: "Lora_700Bold",
    lineHeight: 28,
  },
  langLine: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    letterSpacing: 0.4,
  },
  closeBtn: {
    paddingTop: 3,
  },
  rule: {
    height: StyleSheet.hairlineWidth,
  },
  body: {
    marginTop: 0,
  },
  bodyContent: {
    paddingTop: 18,
    gap: 0,
  },

  // ── Rich content ──
  scriptRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 6,
  },
  originalScript: {
    fontSize: 34,
    fontFamily: "Lora_700Bold",
    lineHeight: 42,
    letterSpacing: 1,
  },
  badge: {
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 2,
  },
  badgeText: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.8,
  },
  translit: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    fontStyle: "italic",
    marginBottom: 4,
  },
  posMeta: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    letterSpacing: 0.3,
    marginBottom: 16,
  },
  section: {
    marginBottom: 18,
    marginTop: 16,
    gap: 8,
  },
  sectionLabel: {
    fontSize: 9,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1.4,
    textTransform: "uppercase",
    marginBottom: 2,
  },
  rootBox: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 2,
    paddingVertical: 10,
    paddingHorizontal: 14,
    gap: 4,
  },
  rootScript: {
    fontSize: 20,
    fontFamily: "Lora_700Bold",
    letterSpacing: 0.5,
  },
  rootMeaning: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
    fontStyle: "italic",
  },
  defRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
  },
  defNum: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    lineHeight: 22,
    minWidth: 14,
    textAlign: "right",
  },
  defText: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    lineHeight: 24,
  },
  defTextMuted: {
    flex: 1,
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 21,
  },
  etym: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 23,
  },
  usage: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 23,
  },
  related: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 21,
    fontStyle: "italic",
  },
  verseCard: {
    borderLeftWidth: 3,
    borderRadius: 2,
    paddingVertical: 10,
    paddingLeft: 14,
    paddingRight: 10,
    gap: 4,
  },
  verseRefRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  verseRef: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  verseText: {
    fontSize: 14,
    fontFamily: "Lora_400Regular",
    lineHeight: 22,
  },

  // ── Basic content ──
  metaRowBasic: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 6,
    marginTop: 4,
  },
  posBasic: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    letterSpacing: 0.2,
  },
  translitBasic: {
    fontSize: 20,
    fontFamily: "Lora_700Bold",
    fontStyle: "italic",
    marginBottom: 16,
  },
  noRichNotice: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 2,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 8,
  },
  noRichText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    flex: 1,
    lineHeight: 18,
  },

  // ── No entry ──
  noEntry: {
    paddingVertical: 32,
    alignItems: "center",
    gap: 6,
  },
  noEntryTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  noEntryText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
    textAlign: "center",
    paddingHorizontal: 12,
  },
  footer: {
    paddingTop: 12,
    marginTop: 4,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  footerText: {
    fontSize: 10,
    fontFamily: "Inter_400Regular",
    letterSpacing: 0.3,
  },
});
