import { View, Text, TouchableOpacity, Share, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { MaterialIcons } from '@expo/vector-icons';
import { useSavedStore } from '@/stores/savedStore';
import { Colors, Fonts, Radius } from '@/constants/theme';
import type { Ayah } from '@/types';

type Props = {
  ayah: Ayah;
};

export function VerseActions({ ayah }: Props) {
  const isSaved = useSavedStore((s) => s.isSaved);
  const toggleSave = useSavedStore((s) => s.toggleSave);

  const id = `${ayah.surah}:${ayah.ayah}`;
  const saved = isSaved(id);

  const handleShare = async () => {
    await Share.share({
      message: `${ayah.arabic}\n\n"${ayah.translation}"\n\n— ${ayah.surahName} ${ayah.surah}:${ayah.ayah}`,
    });
  };

  return (
    <View style={styles.row}>
      <TouchableOpacity
        onPress={() => toggleSave(ayah)}
        style={[styles.button, saved && styles.buttonSaved]}
        activeOpacity={0.75}
      >
        {saved ? (
          <MaterialIcons name="bookmark" size={17} color={Colors.success} />
        ) : (
          <Feather name="bookmark" size={17} color={Colors.textSecondary} />
        )}
        <Text style={[styles.buttonText, saved && styles.buttonTextSaved]}>
          {saved ? 'Saved' : 'Save'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleShare}
        style={styles.button}
        activeOpacity={0.75}
      >
        <Feather name="share-2" size={17} color={Colors.textSecondary} />
        <Text style={styles.buttonText}>Share</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 13,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.elevated,
  },
  buttonSaved: {
    borderColor: Colors.successBorder,
    backgroundColor: Colors.successBg,
  },
  buttonText: {
    fontFamily: Fonts.medium,
    fontSize: 13,
    color: Colors.textSecondary,
  },
  buttonTextSaved: {
    color: Colors.success,
  },
});
