import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Fonts, Radius } from '@/constants/theme';
import type { Story, StoryCategory } from '@/data/stories';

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

type Props = {
  story: Story;
  onPress: () => void;
};

export function StoryCard({ story, onPress }: Props) {
  const color = CATEGORY_COLOR[story.category];
  const label = CATEGORY_LABEL[story.category];

  return (
    <TouchableOpacity onPress={onPress} style={styles.card} activeOpacity={0.85}>
      {/* Top row — category badge + surah ref */}
      <View style={styles.top}>
        <View style={[styles.badge, { borderColor: color }]}>
          <Text style={[styles.badgeText, { color }]}>{label}</Text>
        </View>
        <Text style={styles.surahRef}>{story.surahRef}</Text>
      </View>

      {/* Title */}
      <Text style={styles.title}>{story.title}</Text>
      <Text style={styles.titleArabic}>{story.titleArabic}</Text>

      {/* Teaser */}
      <Text style={styles.teaser} numberOfLines={2}>
        {story.teaser}
      </Text>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={[styles.readMore, { color }]}>Read story ›</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 20,
    marginBottom: 14,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  badge: {
    borderWidth: 1,
    borderRadius: Radius.sm,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: {
    fontFamily: Fonts.medium,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  surahRef: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    color: Colors.textMuted,
  },
  title: {
    fontFamily: Fonts.medium,
    fontSize: 18,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  titleArabic: {
    fontFamily: Fonts.arabic,
    fontSize: 20,
    color: Colors.textSecondary,
    marginBottom: 12,
    lineHeight: 32,
  },
  teaser: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: Colors.textMuted,
    lineHeight: 20,
    marginBottom: 16,
  },
  footer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
    paddingTop: 12,
  },
  readMore: {
    fontFamily: Fonts.medium,
    fontSize: 12,
    letterSpacing: 0.3,
  },
});
