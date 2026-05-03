import React, { useEffect, useRef } from "react";
import {
  Animated,
  Linking,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { type BibleBook } from "@/constants/bible";
import { type BibleVideo, getVideosForChapter } from "@/constants/bibleVideos";
import { useColors } from "@/hooks/useColors";

const USE_NATIVE_DRIVER = Platform.OS !== "web";

interface Props {
  book: BibleBook;
  chapter: number;
  verse: number;
  visible: boolean;
  onClose: () => void;
}

export default function BibleVideosModal({ book, chapter, verse, visible, onClose }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const slideAnim = useRef(new Animated.Value(500)).current;
  const backdropAnim = useRef(new Animated.Value(0)).current;

  const videos = getVideosForChapter(book.id, chapter);

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(slideAnim, { toValue: 0, useNativeDriver: USE_NATIVE_DRIVER, damping: 18, stiffness: 120 }),
        Animated.timing(backdropAnim, { toValue: 1, duration: 220, useNativeDriver: USE_NATIVE_DRIVER }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, { toValue: 500, duration: 260, useNativeDriver: USE_NATIVE_DRIVER }),
        Animated.timing(backdropAnim, { toValue: 0, duration: 200, useNativeDriver: USE_NATIVE_DRIVER }),
      ]).start();
    }
  }, [visible]);

  const openVideo = (video: BibleVideo) => {
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(video.query)}`;
    Linking.openURL(url).catch(() => {});
  };

  return (
    <Modal transparent visible={visible} animationType="none" onRequestClose={onClose} statusBarTranslucent>
      <Animated.View
        style={[styles.backdrop, { opacity: backdropAnim }]}
        pointerEvents={visible ? "auto" : "none"}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      </Animated.View>

      <Animated.View
        style={[
          styles.sheet,
          {
            backgroundColor: colors.card,
            paddingBottom: insets.bottom + 16,
            transform: [{ translateY: slideAnim }],
          },
        ]}
        pointerEvents={visible ? "auto" : "none"}
      >
        {/* Handle */}
        <View style={styles.handleBar}>
          <View style={[styles.handle, { backgroundColor: colors.border }]} />
        </View>

        {/* Header */}
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <View>
            <Text style={[styles.headerLabel, { color: colors.mutedForeground }]}>
              {book.name.toUpperCase()}  ·  CHAPTER {chapter}
            </Text>
            <Text style={[styles.headerTitle, { color: colors.foreground }]}>
              Related Videos
            </Text>
          </View>
          <Pressable
            onPress={onClose}
            hitSlop={12}
            style={({ pressed }) => [styles.closeBtn, { opacity: pressed ? 0.5 : 1, borderColor: colors.border }]}
          >
            <Text style={[styles.closeBtnText, { color: colors.mutedForeground }]}>✕</Text>
          </Pressable>
        </View>

        {/* Video list */}
        <ScrollView
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          {videos.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
                No videos available for this passage.
              </Text>
            </View>
          ) : (
            videos.map((video, i) => (
              <Pressable
                key={i}
                onPress={() => openVideo(video)}
                style={({ pressed }) => [
                  styles.videoCard,
                  { backgroundColor: colors.background, borderColor: colors.border, opacity: pressed ? 0.75 : 1 },
                ]}
              >
                {/* Thumbnail placeholder */}
                <View style={styles.thumbnail}>
                  <View style={[styles.thumbBg, { backgroundColor: "#1A1A2E" }]}>
                    {/* YouTube-style play button */}
                    <View style={styles.playBubble}>
                      <View style={styles.playTriangle} />
                    </View>
                  </View>
                  {/* YouTube badge */}
                  <View style={styles.ytBadge}>
                    <Text style={styles.ytBadgeText}>▶ YouTube</Text>
                  </View>
                </View>

                {/* Video info */}
                <View style={styles.videoInfo}>
                  <Text style={[styles.videoTitle, { color: colors.foreground }]} numberOfLines={2}>
                    {video.title}
                  </Text>
                  <Text style={[styles.videoChannel, { color: colors.mutedForeground }]} numberOfLines={1}>
                    {video.channel}
                  </Text>
                  <Text style={[styles.videoTap, { color: colors.accent }]}>
                    Tap to watch
                  </Text>
                </View>
              </Pressable>
            ))
          )}

          {/* Attribution note */}
          {videos.length > 0 && (
            <Text style={[styles.attribution, { color: colors.mutedForeground }]}>
              Opens YouTube search for selected video
            </Text>
          )}
        </ScrollView>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  sheet: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: "80%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 16,
  },
  handleBar: { alignItems: "center", paddingTop: 10, paddingBottom: 4 },
  handle: { width: 36, height: 4, borderRadius: 2 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerLabel: { fontSize: 10, fontFamily: "Inter_600SemiBold", letterSpacing: 2, marginBottom: 2 },
  headerTitle: { fontSize: 18, fontFamily: "Lora_700Bold" },
  closeBtn: { width: 28, height: 28, borderRadius: 14, borderWidth: StyleSheet.hairlineWidth, alignItems: "center", justifyContent: "center" },
  closeBtnText: { fontSize: 12, fontFamily: "Inter_400Regular" },

  listContent: { padding: 16, gap: 12 },

  videoCard: {
    flexDirection: "row",
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
    alignItems: "stretch",
  },

  /* Thumbnail */
  thumbnail: { width: 110, position: "relative" },
  thumbBg: { flex: 1, minHeight: 80, alignItems: "center", justifyContent: "center" },
  playBubble: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FF0000",
    alignItems: "center",
    justifyContent: "center",
  },
  playTriangle: {
    width: 0,
    height: 0,
    borderStyle: "solid",
    borderTopWidth: 7,
    borderBottomWidth: 7,
    borderLeftWidth: 12,
    borderTopColor: "transparent",
    borderBottomColor: "transparent",
    borderLeftColor: "#FFFFFF",
    marginLeft: 3,
  },
  ytBadge: {
    position: "absolute",
    bottom: 5,
    left: 5,
    backgroundColor: "rgba(0,0,0,0.7)",
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 3,
  },
  ytBadgeText: { color: "#FFFFFF", fontSize: 9, fontFamily: "Inter_600SemiBold" },

  /* Info */
  videoInfo: { flex: 1, padding: 10, justifyContent: "center", gap: 3 },
  videoTitle: { fontSize: 13, fontFamily: "Lora_600SemiBold", lineHeight: 18 },
  videoChannel: { fontSize: 11, fontFamily: "Inter_400Regular" },
  videoTap: { fontSize: 11, fontFamily: "Inter_500Medium", marginTop: 4 },

  emptyState: { alignItems: "center", paddingVertical: 40 },
  emptyText: { fontSize: 14, fontFamily: "Inter_400Regular" },
  attribution: { fontSize: 10, fontFamily: "Inter_400Regular", textAlign: "center", paddingTop: 8, paddingBottom: 4 },
});
