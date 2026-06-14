import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DailyCard } from '@/components/DailyCard';
import { Colors, Fonts } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Bismillah greeting */}
        <View style={styles.greetingSection}>
          <Text style={styles.bismillah}>
            بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
          </Text>
          <Text style={styles.bismillahEn}>
            In the name of God, the Most Gracious, the Most Merciful
          </Text>
        </View>

        {/* Section divider */}
        <View style={styles.sectionRow}>
          <View style={styles.sectionLine} />
          <Text style={styles.sectionLabel}>TODAY'S VERSE</Text>
          <View style={styles.sectionLine} />
        </View>

        <DailyCard />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.deep,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  greetingSection: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 32,
  },
  bismillah: {
    fontFamily: Fonts.arabic,
    fontSize: 28,
    color: Colors.gold,
    textAlign: 'center',
    writingDirection: 'rtl',
    lineHeight: 48,
  },
  bismillahEn: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 8,
    letterSpacing: 0.3,
    lineHeight: 18,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  sectionLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
  },
  sectionLabel: {
    fontFamily: Fonts.medium,
    fontSize: 10,
    color: Colors.textMuted,
    letterSpacing: 2.5,
  },
});
