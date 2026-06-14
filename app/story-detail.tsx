import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import { AyahCard } from '@/components/AyahCard';
import { TafseerPanel } from '@/components/TafseerPanel';
import { STORIES } from '@/data/stories';
import { fetchAyah } from '@/lib/quranApi';
import { getApiUrl } from '@/lib/api';
import { readFromStorage, writeToStorage } from '@/lib/asyncStorage';
import { Colors, Fonts, Radius } from '@/constants/theme';
import type { Ayah } from '@/types';
import type { StoryCategory } from '@/data/stories';

type StoryContent = {
  narrative: string;
  lessons: string[];
};

const CATEGORY_COLOR: Record<StoryCategory, string> = {
  prophet: Colors.gold,
  lesson: Colors.success,
  nation: Colors.textSecondary,
};

const CATEGORY_LABEL: Record<StoryCategory, string> = {
  prophet: 'Prophet',
  lesson: 'Lesson',
  nation: 'Nation & Event',
};

function cacheKey(id: string) {
  return `story_content_${id}`;
}

export default function StoryDetailModal() {
  const { storyId } = useLocalSearchParams<{ storyId: string }>();
  const story = STORIES.find((s) => s.id === storyId) ?? null;

  const [ayah, setAyah] = useState<Ayah | null>(null);
  const [ayahLoading, setAyahLoading] = useState(true);

  const [content, setContent] = useState<StoryContent | null>(null);
  const [contentLoading, setContentLoading] = useState(true);
  const [contentError, setContentError] = useState<string | null>(null);
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    return () => { isMounted.current = false; };
  }, []);

  // Load ayah and AI content in parallel on mount
  useEffect(() => {
    if (!story) return;

    // Featured ayah
    setAyahLoading(true);
    fetchAyah(story.featuredVerse.surah, story.featuredVerse.ayah)
      .then((a) => { if (isMounted.current) setAyah(a); })
      .catch(() => { if (isMounted.current) setAyah(null); })
      .finally(() => { if (isMounted.current) setAyahLoading(false); });

    // AI content — check cache first
    setContentLoading(true);
    setContentError(null);

    readFromStorage<StoryContent>(cacheKey(story.id)).then(async (cached) => {
      if (!isMounted.current) return;
      if (cached) {
        setContent(cached);
        setContentLoading(false);
        return;
      }

      // Generate via API
      try {
        const res = await fetch(getApiUrl('/api/story'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: story.id,
            title: story.title,
            titleArabic: story.titleArabic,
            category: story.category,
            surahRef: story.surahRef,
            relatedVerses: story.relatedVerses,
          }),
        });

        const data = await res.json() as StoryContent & { error?: string };
        if (!isMounted.current) return;

        if (!res.ok || data.error) {
          setContentError(data.error ?? 'Could not generate content.');
          setContentLoading(false);
          return;
        }

        setContent(data);
        setContentLoading(false);
        // Cache for future opens
        await writeToStorage(cacheKey(story.id), data);
      } catch {
        if (isMounted.current) {
          setContentError('Network error. Please check your connection.');
          setContentLoading(false);
        }
      }
    });
  }, [story?.id]);

  const retryContent = async () => {
    if (!story) return;
    setContentError(null);
    setContentLoading(true);
    try {
      const res = await fetch(getApiUrl('/api/story'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: story.id,
          title: story.title,
          titleArabic: story.titleArabic,
          category: story.category,
          surahRef: story.surahRef,
          relatedVerses: story.relatedVerses,
        }),
      });
      const data = await res.json() as StoryContent & { error?: string };
      if (!res.ok || data.error) {
        setContentError(data.error ?? 'Could not generate content.');
      } else {
        setContent(data);
        await writeToStorage(cacheKey(story.id), data);
      }
    } catch {
      setContentError('Network error. Please check your connection.');
    } finally {
      setContentLoading(false);
    }
  };

  if (!story) {
    return (
      <View style={styles.outer}>
        <SafeAreaView style={styles.flex}>
          <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
            <Feather name="x" size={18} color={Colors.textSecondary} />
          </TouchableOpacity>
        </SafeAreaView>
      </View>
    );
  }

  const categoryColor = CATEGORY_COLOR[story.category];
  const categoryLabel = CATEGORY_LABEL[story.category];

  return (
    <View style={styles.outer}>
      <SafeAreaView style={styles.flex}>
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Top bar */}
          <View style={styles.topBar}>
            <View style={[styles.categoryBadge, { borderColor: categoryColor }]}>
              <Text style={[styles.categoryText, { color: categoryColor }]}>
                {categoryLabel}
              </Text>
            </View>
            <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
              <Feather name="x" size={18} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Story header */}
          <View style={styles.storyHeader}>
            <Text style={styles.storyTitle}>{story.title}</Text>
            <Text style={styles.storyTitleArabic}>{story.titleArabic}</Text>
            <Text style={styles.surahRef}>{story.surahRef}</Text>
          </View>

          {/* ── Featured verse ── */}
          <SectionDivider label="FEATURED VERSE" />
          <View style={styles.card}>
            {ayahLoading ? (
              <View style={styles.centeredRow}>
                <ActivityIndicator size="small" color={Colors.gold} />
                <Text style={styles.inlineLabel}>Loading verse…</Text>
              </View>
            ) : ayah ? (
              <>
                <AyahCard ayah={ayah} />
                <TafseerPanel ayah={ayah} />
              </>
            ) : (
              <Text style={styles.errorText}>Could not load verse.</Text>
            )}
          </View>

          {/* ── Narrative ── */}
          <SectionDivider label="THE STORY" />
          {contentLoading ? (
            <View style={styles.centeredRow}>
              <ActivityIndicator size="small" color={Colors.gold} />
              <Text style={styles.inlineLabel}>Generating reflection…</Text>
            </View>
          ) : contentError ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{contentError}</Text>
              <TouchableOpacity onPress={retryContent} style={styles.retryButton}>
                <Text style={styles.retryText}>Try again</Text>
              </TouchableOpacity>
            </View>
          ) : content ? (
            <Text style={styles.narrative}>{content.narrative}</Text>
          ) : null}

          {/* ── Key lessons ── */}
          {content ? (
            <>
              <SectionDivider label="KEY LESSONS" />
              <View style={styles.lessonsCard}>
                {content.lessons.map((lesson, i) => (
                  <View key={i} style={[styles.lessonRow, i > 0 && styles.lessonBorder]}>
                    <Text style={styles.lessonDot}>◆</Text>
                    <Text style={styles.lessonText}>{lesson}</Text>
                  </View>
                ))}
              </View>
            </>
          ) : null}

          {/* ── Related verses ── always visible */}
          <SectionDivider label="RELATED VERSES" />
          <View style={styles.relatedCard}>
            {story.relatedVerses.map((rv, i) => (
              <View key={i} style={[styles.relatedRow, i > 0 && styles.relatedBorder]}>
                <View style={styles.relatedRef}>
                  <Text style={styles.relatedRefText}>{rv.surah}:{rv.ayah}</Text>
                </View>
                <Text style={styles.relatedNote}>{rv.note}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function SectionDivider({ label }: { label: string }) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionLine} />
      <Text style={styles.sectionLabel}>{label}</Text>
      <View style={styles.sectionLine} />
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    backgroundColor: Colors.elevated,
  },
  flex: { flex: 1 },
  scrollContent: {
    padding: 20,
    paddingBottom: 52,
  },

  // ── Top bar ──────────────────────────────────────────────────
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  categoryBadge: {
    borderWidth: 1,
    borderRadius: Radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  categoryText: {
    fontFamily: Fonts.medium,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: Radius.xl,
    backgroundColor: Colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ── Story header ─────────────────────────────────────────────
  storyHeader: {
    marginBottom: 28,
  },
  storyTitle: {
    fontFamily: Fonts.medium,
    fontSize: 26,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  storyTitleArabic: {
    fontFamily: Fonts.arabic,
    fontSize: 26,
    color: Colors.textSecondary,
    lineHeight: 44,
    marginBottom: 6,
  },
  surahRef: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    color: Colors.textMuted,
  },

  // ── Section divider ──────────────────────────────────────────
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 28,
    marginBottom: 16,
  },
  sectionLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
  },
  sectionLabel: {
    fontFamily: Fonts.medium,
    fontSize: 9,
    color: Colors.textMuted,
    letterSpacing: 2.5,
  },

  // ── Featured verse card ──────────────────────────────────────
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.goldCard,
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  // ── Loading / error helpers ──────────────────────────────────
  centeredRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 20,
  },
  inlineLabel: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: Colors.textMuted,
  },
  errorBox: {
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.errorBorder,
    backgroundColor: Colors.errorBg,
    padding: 14,
    gap: 10,
  },
  errorText: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: Colors.textMuted,
    lineHeight: 20,
  },
  retryButton: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.elevated,
    borderRadius: Radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  retryText: {
    fontFamily: Fonts.medium,
    fontSize: 12,
    color: Colors.textSecondary,
  },

  // ── Narrative ────────────────────────────────────────────────
  narrative: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 26,
  },

  // ── Lessons card ─────────────────────────────────────────────
  lessonsCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 20,
    paddingVertical: 4,
  },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingVertical: 14,
  },
  lessonBorder: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
  },
  lessonDot: {
    fontSize: 7,
    color: Colors.gold,
    lineHeight: 22,
    marginTop: 2,
  },
  lessonText: {
    flex: 1,
    fontFamily: Fonts.sans,
    fontSize: 14,
    color: Colors.textPrimary,
    lineHeight: 22,
  },

  // ── Related verses card ───────────────────────────────────────
  relatedCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 20,
    paddingVertical: 4,
  },
  relatedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
  },
  relatedBorder: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
  },
  relatedRef: {
    backgroundColor: Colors.goldBg,
    borderWidth: 1,
    borderColor: Colors.goldBorder,
    borderRadius: Radius.sm,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 44,
    alignItems: 'center',
  },
  relatedRefText: {
    fontFamily: Fonts.medium,
    fontSize: 11,
    color: Colors.gold,
  },
  relatedNote: {
    flex: 1,
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
});
