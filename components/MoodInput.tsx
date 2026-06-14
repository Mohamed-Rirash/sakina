import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Colors, Fonts, Radius } from '@/constants/theme';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  loading: boolean;
};

export function MoodInput({ value, onChangeText, onSubmit, loading }: Props) {
  const disabled = loading || value.trim().length === 0;

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder="How are you feeling? Or ask about a topic, a question, anything on your mind…"
        placeholderTextColor={Colors.textMuted}
        multiline
        textAlignVertical="top"
        editable={!loading}
      />

      <TouchableOpacity
        onPress={onSubmit}
        disabled={disabled}
        style={[styles.button, disabled && styles.buttonDisabled]}
        activeOpacity={0.82}
      >
        {loading ? (
          <ActivityIndicator size="small" color={Colors.deep} />
        ) : null}
        <Text style={[styles.buttonText, disabled && styles.buttonTextDisabled]}>
          {loading ? 'Finding verse…' : 'Find Verse'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  input: {
    backgroundColor: Colors.elevated,
    borderWidth: 1,
    borderColor: Colors.overlay,
    borderRadius: Radius.lg,
    padding: 18,
    fontSize: 14,
    fontFamily: Fonts.sans,
    color: Colors.textPrimary,
    minHeight: 120,
    lineHeight: 22,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.gold,
    borderRadius: Radius.lg,
    paddingVertical: 16,
  },
  buttonDisabled: {
    opacity: 0.38,
  },
  buttonText: {
    fontFamily: Fonts.medium,
    fontSize: 14,
    color: Colors.deep,
    letterSpacing: 0.2,
  },
  buttonTextDisabled: {
    color: Colors.deep,
  },
});
