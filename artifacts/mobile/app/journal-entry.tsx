import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router, Stack, useLocalSearchParams } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BOOKS } from "@/constants/bible";
import { useJournal } from "@/context/JournalContext";
import { useColors } from "@/hooks/useColors";

function formatDateFull(ts: number) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(ts));
}

function formatTime(ts: number) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(ts));
}

export default function JournalEntryScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id, verseRef: prefillVerseRef, bookName: prefillBookName, chapter: prefillChapter, verse: prefillVerse } =
    useLocalSearchParams<{
      id: string;
      verseRef?: string;
      bookName?: string;
      chapter?: string;
      verse?: string;
    }>();

  const { entries, addEntry, updateEntry, deleteEntry, getEntry } = useJournal();
  const isNew = id === "new";

  const existing = isNew ? undefined : getEntry(id);

  // Structured verse data from params — stored once at creation, never overwritten by text edits
  const structuredVerse = React.useMemo(() => {
    if (!prefillBookName || !prefillChapter || !prefillVerse) return {};
    const book = BOOKS.find(b => b.name === prefillBookName);
    return {
      bookId: book?.id,
      bookName: prefillBookName,
      chapter: parseInt(prefillChapter, 10),
      verse: parseInt(prefillVerse, 10),
    };
  }, []);

  const [title, setTitle] = useState(existing?.title ?? "");
  const [body, setBody] = useState(existing?.body ?? "");
  const [verseRef, setVerseRef] = useState(
    existing?.verseRef ??
    (prefillVerseRef ?? (prefillBookName && prefillChapter && prefillVerse
      ? `${prefillBookName} ${prefillChapter}:${prefillVerse}`
      : ""))
  );
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved">("idle");
  const entryIdRef = useRef<string | null>(isNew ? null : (id as string));
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const createdAtRef = useRef<number>(existing?.createdAt ?? Date.now());

  useEffect(() => {
    if (!isNew && existing) {
      setTitle(existing.title);
      setBody(existing.body);
      setVerseRef(existing.verseRef ?? "");
    }
  }, []);

  const triggerSave = (newTitle: string, newBody: string, newVerseRef: string) => {
    if (!newTitle.trim() && !newBody.trim()) return;
    clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => {
      if (!entryIdRef.current) {
        const entry = addEntry({
          title: newTitle,
          body: newBody,
          verseRef: newVerseRef.trim() || undefined,
          ...structuredVerse,
        });
        entryIdRef.current = entry.id;
      } else {
        updateEntry(entryIdRef.current, {
          title: newTitle,
          body: newBody,
          verseRef: newVerseRef.trim() || undefined,
        });
      }
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 1800);
    }, 600);
  };

  const handleTitleChange = (text: string) => {
    setTitle(text);
    triggerSave(text, body, verseRef);
  };

  const handleBodyChange = (text: string) => {
    setBody(text);
    triggerSave(title, text, verseRef);
  };

  const handleVerseRefChange = (text: string) => {
    setVerseRef(text);
    triggerSave(title, body, text);
  };

  const handleDone = () => {
    clearTimeout(saveTimeoutRef.current);
    if (!title.trim() && !body.trim()) {
      router.back();
      return;
    }
    if (!entryIdRef.current) {
      addEntry({ title, body, verseRef: verseRef.trim() || undefined, ...structuredVerse });
    } else {
      updateEntry(entryIdRef.current, {
        title,
        body,
        verseRef: verseRef.trim() || undefined,
      });
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  };

  const handleDelete = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert("Delete Entry", "Permanently delete this journal entry?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          if (entryIdRef.current) deleteEntry(entryIdRef.current);
          router.back();
        },
      },
    ]);
  };

  const displayDate = formatDateFull(createdAtRef.current);
  const displayTime = formatTime(createdAtRef.current);

  return (
    <>
      <Stack.Screen
        options={{
          title: "",
          headerBackTitle: "Journal",
          headerStyle: { backgroundColor: colors.background },
          headerShadowVisible: false,
          headerTintColor: colors.foreground,
          headerRight: () => (
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              {saveStatus === "saved" && (
                <Text style={{ fontSize: 12, fontFamily: "Inter_400Regular", color: colors.mutedForeground }}>
                  Saved
                </Text>
              )}
              <Pressable
                onPress={handleDone}
                style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
              >
                <Text style={{ fontSize: 16, fontFamily: "Inter_600SemiBold", color: colors.accent }}>
                  Done
                </Text>
              </Pressable>
            </View>
          ),
          headerLeft: !isNew && entryIdRef.current
            ? () => (
                <Pressable
                  onPress={handleDelete}
                  style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1, paddingRight: 8 })}
                >
                  <Feather name="trash-2" size={18} color={colors.mutedForeground} />
                </Pressable>
              )
            : undefined,
        }}
      />

      <KeyboardAvoidingView
        style={[styles.kav, { backgroundColor: colors.background }]}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 88 : 0}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            { paddingBottom: Platform.OS === "web" ? 40 : insets.bottom + 40 },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Date */}
          <View style={[styles.dateRow, { borderBottomColor: colors.border }]}>
            <Text style={[styles.dateText, { color: colors.mutedForeground }]}>
              {displayDate}
            </Text>
            <Text style={[styles.timeText, { color: colors.mutedForeground }]}>
              {displayTime}
            </Text>
          </View>

          {/* Title */}
          <TextInput
            style={[styles.titleInput, { color: colors.foreground }]}
            placeholder="Title (optional)"
            placeholderTextColor={colors.mutedForeground}
            value={title}
            onChangeText={handleTitleChange}
            multiline={false}
            returnKeyType="next"
            maxLength={120}
          />

          {/* Divider */}
          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          {/* Body */}
          <TextInput
            style={[styles.bodyInput, { color: colors.foreground }]}
            placeholder="Write your thoughts, prayers, or spiritual impressions here…"
            placeholderTextColor={colors.mutedForeground}
            value={body}
            onChangeText={handleBodyChange}
            multiline
            textAlignVertical="top"
            scrollEnabled={false}
            autoFocus={isNew && !prefillVerseRef}
          />

          {/* Verse reference row */}
          <View style={[styles.verseRow, { borderTopColor: colors.border }]}>
            <Feather name="bookmark" size={14} color={colors.mutedForeground} />
            <TextInput
              style={[styles.verseInput, { color: colors.foreground }]}
              placeholder="Verse reference (e.g. John 3:16)"
              placeholderTextColor={colors.mutedForeground}
              value={verseRef}
              onChangeText={handleVerseRefChange}
              returnKeyType="done"
              maxLength={60}
            />
            {!!verseRef.trim() && (
              <Pressable
                onPress={() => { setVerseRef(""); triggerSave(title, body, ""); }}
                hitSlop={8}
              >
                <Feather name="x" size={14} color={colors.mutedForeground} />
              </Pressable>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  kav: { flex: 1 },
  scroll: {
    paddingHorizontal: 24,
    paddingTop: 8,
    flexGrow: 1,
  },

  dateRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 10,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginBottom: 4,
  },
  dateText: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    flex: 1,
    letterSpacing: 0.2,
  },
  timeText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },

  titleInput: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.3,
    paddingVertical: 16,
    lineHeight: 30,
  },

  divider: {
    height: StyleSheet.hairlineWidth,
    marginBottom: 16,
  },

  bodyInput: {
    fontSize: 16,
    fontFamily: "Lora_400Regular",
    lineHeight: 28,
    minHeight: 280,
    paddingBottom: 24,
  },

  verseRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    marginTop: 8,
  },
  verseInput: {
    flex: 1,
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    padding: 0,
  },
});
