import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { useEffect, useRef } from 'react';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { useDailyStore } from '@/stores/dailyStore';
import { Colors, Fonts, Radius } from '@/constants/theme';

function LoadingSkeleton() {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.7, duration: 900, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 900, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [opacity]);

  return (
    <Animated.View style={[styles.card, { opacity }]}>
      <View style={styles.skeletonHeader}>
        <View style={[styles.skeletonPill, { width: 80 }]} />
        <View style={[styles.skeletonPill, { width: 48 }]} />
      </View>
      <View style={[styles.skeletonRow, { height: 36, marginTop: 20 }]} />
      <View style={[styles.skeletonRow, { height: 36, marginTop: 6, width: '75%', alignSelf: 'flex-end' }]} />
      <View style={[styles.skeletonRow, { height: 14, marginTop: 20 }]} />
      <View style={[styles.skeletonRow, { height: 14, marginTop: 6, width: '65%' }]} />
    </Animated.View>
  );
}

export function DailyCard() {
  const { ayah, loading, error } = useDailyStore();

  const shimmerX = useRef(new Animated.Value(-120)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.timing(shimmerX, {
        toValue: 440,
        duration: 2200,
        useNativeDriver: true,
      })
    );
    anim.start();
    return () => anim.stop();
  }, [shimmerX]);

  if (loading) return <LoadingSkeleton />;

  if (error) {
    return (
      <View style={styles.card}>
        <View style={styles.errorContainer}>
          <Feather name="wifi-off" size={28} color={Colors.textMuted} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      </View>
    );
  }

  if (!ayah) return null;

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={() =>
        router.push({
          pathname: '/daily-ayah',
          params: { ayahJson: JSON.stringify(ayah) },
        })
      }
    >
      <View style={styles.card}>
        {/* Gold shimmer sweep */}
        <Animated.View
          style={[styles.shimmer, { transform: [{ translateX: shimmerX }] }]}
          pointerEvents="none"
        >
          <LinearGradient
            colors={['transparent', 'rgba(201,168,76,0.14)', 'transparent']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>

        {/* Header row */}
        <View style={styles.header}>
          <Text style={styles.label}>Ayah of the Day</Text>
          <View style={styles.refBadge}>
            <Text style={styles.refText}>
              {ayah.surahName} · {ayah.surah}:{ayah.ayah}
            </Text>
          </View>
        </View>

        {/* Arabic */}
        <Text style={styles.arabic}>{ayah.arabic}</Text>

        {/* Translation */}
        <Text style={styles.translation}>{ayah.translation}</Text>

        {/* Footer row */}
        <View style={styles.footer}>
          <View style={styles.metaRow}>
            <View style={styles.metaBadge}>
              <Text style={styles.metaBadgeText}>Juz {ayah.juz}</Text>
            </View>
            <View style={styles.metaBadge}>
              <Text style={styles.metaBadgeText}>Page {ayah.page}</Text>
            </View>
            {ayah.sajda ? (
              <View style={[styles.metaBadge, styles.metaBadgeGold]}>
                <Text style={styles.metaBadgeGoldText}>Sajda</Text>
              </View>
            ) : null}
          </View>
          <Text style={styles.tapHint}>Read more ›</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.goldCard,
    padding: 20,
    overflow: 'hidden',
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 100,
    zIndex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  label: {
    fontFamily: Fonts.medium,
    fontSize: 10,
    color: Colors.gold,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  refBadge: {
    backgroundColor: Colors.goldBg,
    borderWidth: 1,
    borderColor: Colors.goldBorder,
    borderRadius: Radius.sm,
    paddingHorizontal: 9,
    paddingVertical: 3,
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
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
  },
  metaRow: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
  },
  metaBadge: {
    backgroundColor: Colors.elevated,
    borderRadius: Radius.xs,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  metaBadgeText: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    color: Colors.textMuted,
  },
  metaBadgeGold: {
    backgroundColor: Colors.goldBg,
  },
  metaBadgeGoldText: {
    fontFamily: Fonts.medium,
    fontSize: 11,
    color: Colors.gold,
  },
  tapHint: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    color: Colors.textMuted,
    letterSpacing: 0.3,
  },
  errorContainer: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: 28,
  },
  errorText: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  skeletonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  skeletonPill: {
    height: 18,
    backgroundColor: Colors.overlay,
    borderRadius: Radius.sm,
  },
  skeletonRow: {
    backgroundColor: Colors.overlay,
    borderRadius: Radius.sm,
    width: '100%',
  },
});
