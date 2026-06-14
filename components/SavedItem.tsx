import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors, Fonts, Radius } from '@/constants/theme';
import type { SavedAyah } from '@/types';

type Props = {
  item: SavedAyah;
  onDelete: (id: string) => void;
};

export function SavedItem({ item, onDelete }: Props) {
  const renderRightActions = () => (
    <TouchableOpacity
      onPress={() => onDelete(item.id)}
      style={styles.deleteAction}
      activeOpacity={0.8}
    >
      <Feather name="trash-2" size={18} color="white" />
      <Text style={styles.deleteLabel}>Delete</Text>
    </TouchableOpacity>
  );

  return (
    <Swipeable
      renderRightActions={renderRightActions}
      overshootRight={false}
      friction={2}
    >
      <TouchableOpacity
        style={styles.row}
        onPress={() =>
          router.push({
            pathname: '/saved-detail',
            params: { savedAyahJson: JSON.stringify(item) },
          })
        }
        activeOpacity={0.72}
      >
        {/* Meta row */}
        <View style={styles.meta}>
          <Text style={styles.surahName}>{item.surahName}</Text>
          <View style={styles.refBadge}>
            <Text style={styles.refText}>
              {item.surah}:{item.ayah}
            </Text>
          </View>
        </View>

        {/* Arabic preview */}
        <Text style={styles.arabicPreview} numberOfLines={1}>
          {item.arabic}
        </Text>

        {/* Translation */}
        <Text style={styles.translation} numberOfLines={1}>
          {item.translation}
        </Text>
      </TouchableOpacity>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: Colors.surface,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  surahName: {
    fontFamily: Fonts.medium,
    fontSize: 13,
    color: Colors.textPrimary,
    letterSpacing: 0.1,
  },
  refBadge: {
    backgroundColor: Colors.goldBg,
    borderWidth: 1,
    borderColor: Colors.goldBorder,
    borderRadius: Radius.sm,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  refText: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    color: Colors.gold,
  },
  arabicPreview: {
    fontFamily: Fonts.arabic,
    fontSize: 17,
    color: Colors.textSecondary,
    textAlign: 'right',
    lineHeight: 30,
    marginBottom: 4,
  },
  translation: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: Colors.textMuted,
    lineHeight: 19,
  },
  deleteAction: {
    backgroundColor: Colors.error,
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  deleteLabel: {
    fontFamily: Fonts.medium,
    fontSize: 11,
    color: 'white',
  },
});
