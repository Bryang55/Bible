import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { TAG_PALETTE, type Tag, useTags } from "@/context/TagsContext";
import { useColors } from "@/hooks/useColors";

interface Props {
  visible: boolean;
  bookId: number;
  bookName: string;
  chapter: number;
  verse: number;
  verseText: string;
  translation: string;
  onClose: () => void;
}

export default function TagVerseModal({
  visible,
  bookId,
  bookName,
  chapter,
  verse,
  verseText,
  translation,
  onClose,
}: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { tags, addTag, saveVerseToCollections, getTaggedVerse } = useTags();

  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  const [showNewTag, setShowNewTag] = useState(false);
  const [newTagName, setNewTagName] = useState("");
  const [newTagColor, setNewTagColor] = useState(TAG_PALETTE[0]);
  const slideAnim = useRef(new Animated.Value(400)).current;

  useEffect(() => {
    if (visible) {
      const existing = getTaggedVerse(bookId, chapter, verse);
      setSelectedTagIds(existing?.tags ?? []);
      setShowNewTag(false);
      setNewTagName("");
      setNewTagColor(TAG_PALETTE[0]);
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: Platform.OS !== "web",
        tension: 180,
        friction: 22,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 400,
        duration: 200,
        useNativeDriver: Platform.OS !== "web",
      }).start();
    }
  }, [visible]);

  const toggleTag = (tagId: string) => {
    Haptics.selectionAsync();
    setSelectedTagIds(prev =>
      prev.includes(tagId) ? prev.filter(id => id !== tagId) : [...prev, tagId]
    );
  };

  const handleAddNewTag = () => {
    if (!newTagName.trim()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const newTag: Tag = addTag(newTagName.trim(), newTagColor);
    setSelectedTagIds(prev => [...prev, newTag.id]);
    setNewTagName("");
    setShowNewTag(false);
    Keyboard.dismiss();
  };

  const handleSave = () => {
    saveVerseToCollections(bookId, bookName, chapter, verse, verseText, translation, selectedTagIds);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onClose();
  };

  const botPad = Platform.OS === "web" ? 16 : insets.bottom + 16;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.kvRoot}
        pointerEvents="box-none"
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />

        <Animated.View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.card,
              borderTopColor: colors.border,
              paddingBottom: botPad,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* Drag handle */}
          <View style={[styles.handle, { backgroundColor: colors.border }]} />

          {/* Header row */}
          <View style={[styles.header, { borderBottomColor: colors.border }]}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.refLabel, { color: colors.foreground }]}>
                {bookName}{"  "}{chapter}:{verse}
              </Text>
              {!!verseText && (
                <Text
                  style={[styles.verseSnippet, { color: colors.mutedForeground }]}
                  numberOfLines={2}
                >
                  {verseText.trim()}
                </Text>
              )}
            </View>
            <Pressable onPress={onClose} hitSlop={12} style={{ padding: 4 }}>
              <Feather name="x" size={18} color={colors.mutedForeground} />
            </Pressable>
          </View>

          {/* Section label */}
          <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
            YOUR COLLECTIONS
          </Text>

          {/* Tags + new tag form */}
          <ScrollView
            style={{ maxHeight: 260 }}
            contentContainerStyle={styles.tagsContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {tags.length === 0 && !showNewTag && (
              <Text style={[styles.emptyHint, { color: colors.mutedForeground }]}>
                No collections yet — create your first one below.
              </Text>
            )}

            {tags.map(tag => {
              const active = selectedTagIds.includes(tag.id);
              return (
                <Pressable
                  key={tag.id}
                  onPress={() => toggleTag(tag.id)}
                  style={({ pressed }) => [
                    styles.tagChip,
                    {
                      borderColor: active ? tag.color : colors.border,
                      backgroundColor: active ? tag.color + "20" : colors.background,
                      opacity: pressed ? 0.7 : 1,
                    },
                  ]}
                >
                  <View style={[styles.tagDot, { backgroundColor: tag.color }]} />
                  <Text
                    style={[
                      styles.tagChipText,
                      {
                        color: active ? tag.color : colors.foreground,
                        fontFamily: active ? "Inter_600SemiBold" : "Inter_400Regular",
                      },
                    ]}
                  >
                    {tag.name}
                  </Text>
                  {active && (
                    <Feather name="check" size={12} color={tag.color} />
                  )}
                </Pressable>
              );
            })}

            {/* Inline new-tag form */}
            {showNewTag ? (
              <View style={[styles.newTagForm, { borderColor: colors.border, backgroundColor: colors.background }]}>
                <TextInput
                  style={[styles.newTagInput, { color: colors.foreground, borderBottomColor: colors.border }]}
                  placeholder="Collection name…"
                  placeholderTextColor={colors.mutedForeground}
                  value={newTagName}
                  onChangeText={setNewTagName}
                  autoFocus
                  maxLength={30}
                  returnKeyType="done"
                  onSubmitEditing={handleAddNewTag}
                />
                <View style={styles.paletteRow}>
                  {TAG_PALETTE.map(c => (
                    <Pressable
                      key={c}
                      onPress={() => { Haptics.selectionAsync(); setNewTagColor(c); }}
                      style={[
                        styles.paletteDot,
                        { backgroundColor: c },
                        newTagColor === c && styles.paletteDotActive,
                      ]}
                    />
                  ))}
                </View>
                <View style={styles.newTagBtns}>
                  <Pressable
                    onPress={() => { setShowNewTag(false); setNewTagName(""); Keyboard.dismiss(); }}
                    style={({ pressed }) => [styles.cancelBtn, { opacity: pressed ? 0.5 : 1 }]}
                  >
                    <Text style={[styles.cancelBtnText, { color: colors.mutedForeground }]}>Cancel</Text>
                  </Pressable>
                  <Pressable
                    onPress={handleAddNewTag}
                    disabled={!newTagName.trim()}
                    style={({ pressed }) => [
                      styles.addBtn,
                      { backgroundColor: newTagColor, opacity: newTagName.trim() ? (pressed ? 0.7 : 1) : 0.35 },
                    ]}
                  >
                    <Text style={styles.addBtnText}>Add collection</Text>
                  </Pressable>
                </View>
              </View>
            ) : (
              <Pressable
                onPress={() => { Haptics.selectionAsync(); setShowNewTag(true); }}
                style={({ pressed }) => [
                  styles.newTagTrigger,
                  { borderColor: colors.border, opacity: pressed ? 0.6 : 1 },
                ]}
              >
                <Feather name="plus" size={13} color={colors.accent} />
                <Text style={[styles.newTagTriggerText, { color: colors.accent }]}>
                  New collection
                </Text>
              </Pressable>
            )}
          </ScrollView>

          {/* Save */}
          <Pressable
            onPress={handleSave}
            style={({ pressed }) => [
              styles.saveBtn,
              { backgroundColor: colors.accent, opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <Text style={styles.saveBtnText}>
              {selectedTagIds.length === 0
                ? "Remove from all collections"
                : `Save to ${selectedTagIds.length} collection${selectedTagIds.length !== 1 ? "s" : ""}`}
            </Text>
          </Pressable>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  kvRoot: {
    flex: 1,
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 10,
    paddingHorizontal: 20,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 14,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
    marginBottom: 14,
  },
  refLabel: {
    fontSize: 17,
    fontFamily: "Lora_600SemiBold",
    marginBottom: 4,
  },
  verseSnippet: {
    fontSize: 13,
    fontFamily: "Lora_400Regular_Italic",
    lineHeight: 20,
  },
  sectionLabel: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  tagsContent: {
    gap: 8,
    paddingBottom: 4,
  },
  emptyHint: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
    marginBottom: 4,
  },
  tagChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  tagDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  tagChipText: {
    fontSize: 14,
    flex: 1,
  },
  newTagForm: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 10,
    padding: 14,
    gap: 12,
  },
  newTagInput: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  paletteRow: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
  },
  paletteDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
  },
  paletteDotActive: {
    transform: [{ scale: 1.25 }],
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  newTagBtns: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  cancelBtn: { paddingVertical: 4, paddingHorizontal: 8 },
  cancelBtnText: { fontSize: 13, fontFamily: "Inter_400Regular" },
  addBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  addBtnText: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: "#fff" },
  newTagTrigger: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderStyle: "dashed",
  },
  newTagTriggerText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  saveBtn: {
    marginTop: 16,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  saveBtnText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: "#fff",
    letterSpacing: 0.2,
  },
});
