import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { StoryCard } from '@/components/StoryCard';
import { STORIES } from '@/data/stories';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { EmptyState } from '@/components/EmptyState';
import type { StoryCategory } from '@/data/stories';

type Filter = StoryCategory | null;

const FILTERS: { label: string; value: Filter }[] = [
  { label: 'All', value: null },
  { label: 'Prophets', value: 'prophet' },
  { label: 'Lessons', value: 'lesson' },
  { label: 'Nations', value: 'nation' },
];

export default function ReflectScreen() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>(null);

  const results = useMemo(() => {
    let base = filter ? STORIES.filter((s) => s.category === filter) : STORIES;
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.titleArabic.includes(q) ||
        s.teaser.toLowerCase().includes(q) ||
        s.surahRef.toLowerCase().includes(q),
    );
  }, [query, filter]);

  return (
    <SafeAreaView style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Reflect</Text>
        <Text style={styles.subtitle}>Stories and lessons from the Quran</Text>
      </View>

      {/* Search bar */}
      <View style={styles.searchRow}>
        <Feather name="search" size={15} color={Colors.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          value={query}
          onChangeText={setQuery}
          placeholder="Search prophets, topics, surahs…"
          placeholderTextColor={Colors.textMuted}
          returnKeyType="search"
          clearButtonMode="while-editing"
          autoCorrect={false}
        />
        {query.length > 0 ? (
          <TouchableOpacity onPress={() => setQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Feather name="x" size={15} color={Colors.textMuted} />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Category chips + count */}
      <View style={styles.filterBar}>
        <View style={styles.filterChips}>
          {FILTERS.map((f) => {
            const active = filter === f.value;
            return (
              <TouchableOpacity
                key={String(f.value)}
                onPress={() => setFilter(f.value)}
                style={[styles.filterChip, active && styles.filterChipActive]}
                activeOpacity={0.7}
              >
                <Text style={[styles.filterLabel, active && styles.filterLabelActive]}>
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <Text style={styles.count}>{results.length}</Text>
      </View>

      <View style={styles.divider} />

      {/* Stories */}
      {results.length === 0 ? (
        <EmptyState
          icon="search"
          message="No stories found"
          subtext="Try a different search term or remove the filter"
        />
      ) : (
        <FlatList
          data={results}
          keyExtractor={(s) => s.id}
          renderItem={({ item }) => (
            <StoryCard
              story={item}
              onPress={() =>
                router.push({
                  pathname: '/story-detail',
                  params: { storyId: item.id },
                })
              }
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.deep,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 16,
  },
  title: {
    fontFamily: Fonts.medium,
    fontSize: 22,
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 4,
  },

  // ── Search bar ─────────────────────────────────────────────────
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: Colors.elevated,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.overlay,
    gap: 8,
  },
  searchIcon: {
    flexShrink: 0,
  },
  searchInput: {
    flex: 1,
    fontFamily: Fonts.sans,
    fontSize: 14,
    color: Colors.textPrimary,
    padding: 0,
  },

  // ── Category chips ─────────────────────────────────────────────
  filterBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 8,
  },
  filterChips: {
    flex: 1,
    flexDirection: 'row',
    gap: 7,
  },
  filterChip: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterChipActive: {
    borderColor: Colors.goldChip,
    backgroundColor: Colors.goldBg,
  },
  filterLabel: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    color: Colors.textMuted,
  },
  filterLabelActive: {
    fontFamily: Fonts.medium,
    color: Colors.gold,
  },
  count: {
    fontFamily: Fonts.medium,
    fontSize: 12,
    color: Colors.textMuted,
    minWidth: 24,
    textAlign: 'right',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
    marginTop: 14,
    marginBottom: 16,
  },

  // ── List ────────────────────────────────────────────────────────
  list: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
});
