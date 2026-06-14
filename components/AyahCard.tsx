import { View, Text, StyleSheet } from 'react-native';
import { Colors, Fonts, Radius } from '@/constants/theme';
import type { Ayah } from '@/types';

type Props = {
  ayah: Ayah;
};

export function AyahCard({ ayah }: Props) {
  return (
    <View>
      {/* Reference row */}
      <View style={styles.header}>
        <View style={styles.nameGroup}>
          <Text style={styles.surahName}>{ayah.surahName}</Text>
          {ayah.surahNameArabic ? (
            <Text style={styles.surahNameArabic}>{ayah.surahNameArabic}</Text>
          ) : null}
        </View>
        <View style={styles.refBadge}>
          <Text style={styles.refText}>
            {ayah.surah}:{ayah.ayah}
          </Text>
        </View>
      </View>

      {/* Arabic */}
      <Text style={styles.arabic}>{ayah.arabic}</Text>

      {/* Translation */}
      <Text style={styles.translation}>{ayah.translation}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 18,
  },
  nameGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    flexWrap: 'wrap',
  },
  surahName: {
    fontFamily: Fonts.medium,
    fontSize: 11,
    color: Colors.gold,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  surahNameArabic: {
    fontFamily: Fonts.arabic,
    fontSize: 15,
    color: Colors.goldDim,
  },
  refBadge: {
    backgroundColor: Colors.goldBg,
    borderWidth: 1,
    borderColor: Colors.goldBorder,
    borderRadius: Radius.sm,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginLeft: 8,
  },
  refText: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    color: Colors.gold,
  },
  arabic: {
    fontFamily: Fonts.arabic,
    fontSize: 30,
    lineHeight: 56,
    color: Colors.textPrimary,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  translation: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 24,
    marginTop: 16,
  },
});
