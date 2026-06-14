import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { AyahCard } from '@/components/AyahCard';
import { TafseerPanel } from '@/components/TafseerPanel';
import { VerseActions } from '@/components/VerseActions';
import { Colors, Fonts, Radius } from '@/constants/theme';
import type { Ayah } from '@/types';

export default function DailyAyahModal() {
  const { ayahJson } = useLocalSearchParams<{ ayahJson: string }>();

  let ayah: Ayah | null = null;
  try {
    if (ayahJson) ayah = JSON.parse(ayahJson) as Ayah;
  } catch {
    // fall through
  }

  if (!ayah) {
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

  return (
    <View style={styles.outer}>
      <SafeAreaView style={styles.flex}>
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Top bar — meta pills + close */}
          <View style={styles.topBar}>
            <View style={styles.metaRow}>
              {ayah.juz > 0 ? (
                <View style={styles.metaPill}>
                  <Text style={styles.metaPillText}>Juz {ayah.juz}</Text>
                </View>
              ) : null}
              {ayah.page > 0 ? (
                <View style={styles.metaPill}>
                  <Text style={styles.metaPillText}>Page {ayah.page}</Text>
                </View>
              ) : null}
              {ayah.sajda ? (
                <View style={[styles.metaPill, styles.metaPillGold]}>
                  <Text style={styles.metaPillGoldText}>Sajda</Text>
                </View>
              ) : null}
            </View>
            <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
              <Feather name="x" size={18} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Card */}
          <View style={styles.card}>
            <AyahCard ayah={ayah} />
            <TafseerPanel ayah={ayah} defaultExpanded={true} />
          </View>
        </ScrollView>

        {/* Fixed action bar */}
        <View style={styles.actionsBar}>
          <VerseActions ayah={ayah} />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    backgroundColor: Colors.elevated,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 16,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 6,
    flex: 1,
  },
  metaPill: {
    backgroundColor: Colors.overlay,
    borderRadius: Radius.xs,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  metaPillText: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    color: Colors.textMuted,
  },
  metaPillGold: {
    backgroundColor: Colors.goldBg,
  },
  metaPillGoldText: {
    fontFamily: Fonts.medium,
    fontSize: 11,
    color: Colors.gold,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: Radius.xl,
    backgroundColor: Colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.goldCard,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  actionsBar: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
    backgroundColor: Colors.elevated,
  },
});
