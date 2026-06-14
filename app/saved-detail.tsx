import { View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { AyahCard } from '@/components/AyahCard';
import { TafseerPanel } from '@/components/TafseerPanel';
import { VerseActions } from '@/components/VerseActions';
import { Colors, Radius } from '@/constants/theme';
import type { Ayah, SavedAyah } from '@/types';

function savedAyahToAyah(s: SavedAyah): Ayah {
  return {
    surah: s.surah,
    ayah: s.ayah,
    arabic: s.arabic,
    translation: s.translation,
    surahName: s.surahName,
    surahNameArabic: '',
    juz: 0,
    page: 0,
    sajda: false,
  };
}

export default function SavedDetailModal() {
  const { savedAyahJson } = useLocalSearchParams<{ savedAyahJson: string }>();

  let ayah: Ayah | null = null;
  try {
    if (savedAyahJson) {
      const saved = JSON.parse(savedAyahJson) as SavedAyah;
      ayah = savedAyahToAyah(saved);
    }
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
          {/* Top bar */}
          <View style={styles.topBar}>
            <View style={styles.flex} />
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
    marginBottom: 20,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: Radius.xl,
    backgroundColor: Colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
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
