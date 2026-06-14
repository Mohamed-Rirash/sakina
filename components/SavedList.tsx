import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';
import { useSavedStore } from '@/stores/savedStore';
import { SavedItem } from '@/components/SavedItem';
import { EmptyState } from '@/components/EmptyState';
import { Colors, Fonts, Radius } from '@/constants/theme';
import type { SavedAyah, SortOrder } from '@/types';

const SORT_OPTIONS: { label: string; value: SortOrder }[] = [
  { label: 'Newest', value: 'newest' },
  { label: 'Oldest', value: 'oldest' },
  { label: 'By Surah', value: 'surah' },
];

function sortSaved(saved: SavedAyah[], order: SortOrder): SavedAyah[] {
  const copy = [...saved];
  if (order === 'newest') return copy.sort((a, b) => b.savedAt - a.savedAt);
  if (order === 'oldest') return copy.sort((a, b) => a.savedAt - b.savedAt);
  return copy.sort((a, b) => a.surah - b.surah || a.ayah - b.ayah);
}

export function SavedList() {
  const saved = useSavedStore((s) => s.saved);
  const remove = useSavedStore((s) => s.remove);
  const [sort, setSort] = useState<SortOrder>('newest');

  const sorted = sortSaved(saved, sort);

  return (
    <View style={styles.container}>
      {/* Sort chips */}
      <View style={styles.sortBar}>
        {SORT_OPTIONS.map((opt) => {
          const active = sort === opt.value;
          return (
            <TouchableOpacity
              key={opt.value}
              onPress={() => setSort(opt.value)}
              style={[styles.sortChip, active && styles.sortChipActive]}
              activeOpacity={0.7}
            >
              <Text style={[styles.sortLabel, active && styles.sortLabelActive]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* List */}
      {saved.length === 0 ? (
        <EmptyState
          icon="bookmark"
          message="No saved verses yet"
          subtext="Bookmark any ayah to see it here"
        />
      ) : (
        <FlatList
          data={sorted}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <SavedItem item={item} onDelete={remove} />
          )}
          style={styles.list}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 32 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sortBar: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  sortChip: {
    paddingVertical: 5,
    paddingHorizontal: 14,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sortChipActive: {
    borderColor: Colors.goldChip,
    backgroundColor: Colors.goldBg,
  },
  sortLabel: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    color: Colors.textMuted,
  },
  sortLabelActive: {
    fontFamily: Fonts.medium,
    color: Colors.gold,
  },
  list: {
    flex: 1,
  },
});
