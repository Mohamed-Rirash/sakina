import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useVerseStore } from '@/stores/verseStore';
import { MoodInput } from '@/components/MoodInput';
import { AyahCard } from '@/components/AyahCard';
import { TafseerPanel } from '@/components/TafseerPanel';
import { VerseActions } from '@/components/VerseActions';
import { Colors, Fonts, Radius } from '@/constants/theme';

export default function VerseScreen() {
  const { mood, result, theme, loading, error, setMood, fetchVerse } =
    useVerseStore();

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Seek Guidance</Text>
            <Text style={styles.subtitle}>
              Share a feeling, ask a question, or name a topic — the AI searches all 6,236 ayahs by meaning and tafseer to find the most relevant verse for you
            </Text>
          </View>

          {/* Input */}
          <MoodInput
            value={mood}
            onChangeText={setMood}
            onSubmit={fetchVerse}
            loading={loading}
          />

          {/* Error */}
          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {/* Result */}
          {result && !loading ? (
            <View style={styles.resultSection}>
              {theme ? (
                <View style={styles.themeBadge}>
                  <Text style={styles.themeText}>{theme}</Text>
                </View>
              ) : null}

              <View style={styles.card}>
                <AyahCard ayah={result} />
                <TafseerPanel ayah={result} />
              </View>

              <VerseActions ayah={result} />
            </View>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.deep,
  },
  flex: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 48,
  },
  header: {
    paddingTop: 8,
    paddingBottom: 24,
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
    marginTop: 6,
    lineHeight: 20,
  },
  errorBox: {
    marginTop: 14,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.errorBorder,
    backgroundColor: Colors.errorBg,
    padding: 14,
  },
  errorText: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: Colors.error,
    lineHeight: 20,
  },
  resultSection: {
    marginTop: 24,
    gap: 14,
  },
  themeBadge: {
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.goldBorder,
    backgroundColor: Colors.goldBg,
  },
  themeText: {
    fontFamily: Fonts.medium,
    fontSize: 11,
    color: Colors.gold,
    textTransform: 'capitalize',
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.goldCard,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
});
