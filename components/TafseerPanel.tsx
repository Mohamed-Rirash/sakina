import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Animated,
} from 'react-native';
import { useEffect, useRef, useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { fetchTafseer, TAFSEER_SOURCES } from '@/lib/tafseerApi';
import { useSettingsStore } from '@/stores/settingsStore';
import { Colors, Fonts, Radius } from '@/constants/theme';
import type { Ayah } from '@/types';

type Props = {
  ayah: Ayah;
  defaultExpanded?: boolean;
  // Large default so tafseer text is never clipped by the animation ceiling
  maxExpandedHeight?: number;
};

export function TafseerPanel({
  ayah,
  defaultExpanded = false,
  maxExpandedHeight = 2000,
}: Props) {
  const storedSourceId = useSettingsStore((s) => s.tafseerSourceId);
  const setStoredSourceId = useSettingsStore((s) => s.setTafseerSourceId);

  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [selectedId, setSelectedId] = useState(storedSourceId);
  const [showPicker, setShowPicker] = useState(false);
  // Track loading per source so switching never blocks a pending fetch
  const loadingSet = useRef<Set<string>>(new Set());
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [cache, setCache] = useState<Record<string, string>>({});

  const animatedHeight = useRef(
    new Animated.Value(defaultExpanded ? maxExpandedHeight : 0)
  ).current;

  const source = TAFSEER_SOURCES.find((s) => s.id === selectedId) ?? TAFSEER_SOURCES[0];
  const currentText = cache[selectedId] ?? null;

  const doFetch = async (sourceId: string) => {
    if (sourceId in cache || loadingSet.current.has(sourceId)) return;
    const src = TAFSEER_SOURCES.find((s) => s.id === sourceId);
    if (!src) return;

    loadingSet.current.add(sourceId);
    setLoadingId(sourceId);

    const text = await fetchTafseer(ayah.surah, ayah.ayah, src.path);

    loadingSet.current.delete(sourceId);
    setLoadingId((prev) => (prev === sourceId ? null : prev));

    if (text) {
      setCache((prev) => ({ ...prev, [sourceId]: text }));
    }
  };

  useEffect(() => {
    if (defaultExpanded) doFetch(selectedId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = () => {
    if (isExpanded) {
      Animated.timing(animatedHeight, {
        toValue: 0,
        duration: 260,
        useNativeDriver: false,
      }).start();
      setIsExpanded(false);
    } else {
      Animated.timing(animatedHeight, {
        toValue: maxExpandedHeight,
        duration: 300,
        useNativeDriver: false,
      }).start();
      setIsExpanded(true);
      doFetch(selectedId);
    }
  };

  const selectSource = (id: string) => {
    setSelectedId(id);
    setStoredSourceId(id);
    if (isExpanded) doFetch(id);
    setShowPicker(false);
  };

  const isLoading = loadingId === selectedId;

  return (
    <View style={styles.container}>
      {/* Toggle header */}
      <TouchableOpacity onPress={toggle} style={styles.header} activeOpacity={0.7}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerDot}>◆</Text>
          <Text style={styles.label}>Tafseer</Text>
        </View>
        <Feather
          name={isExpanded ? 'chevron-up' : 'chevron-down'}
          size={15}
          color={Colors.textMuted}
        />
      </TouchableOpacity>

      <Animated.View style={{ maxHeight: animatedHeight, overflow: 'hidden' }}>
        {/* Source selector */}
        <TouchableOpacity
          onPress={() => setShowPicker(true)}
          style={styles.sourceTrigger}
          activeOpacity={0.75}
        >
          <Text
            style={[
              styles.sourceName,
              source.isRtl && styles.sourceNameRtl,
            ]}
            numberOfLines={1}
          >
            {source.label}
          </Text>
          <View style={styles.langBadge}>
            <Text style={styles.langBadgeText}>
              {source.isRtl ? 'Arabic' : 'English'}
            </Text>
          </View>
          <Feather name="chevron-down" size={14} color={Colors.textMuted} />
        </TouchableOpacity>

        {/* Tafseer content */}
        <View style={styles.content}>
          {isLoading && !currentText ? (
            <Text style={styles.loadingText}>Loading…</Text>
          ) : currentText ? (
            <Text
              style={[
                styles.tafseerText,
                source.isRtl && styles.tafseerTextRtl,
              ]}
            >
              {currentText}
            </Text>
          ) : null}
        </View>
      </Animated.View>

      {/* Source picker — bottom sheet modal */}
      <Modal
        visible={showPicker}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setShowPicker(false)}
      >
        <View style={styles.modalRoot}>
          {/* Tap backdrop to dismiss */}
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            activeOpacity={1}
            onPress={() => setShowPicker(false)}
          />

          {/* Sheet */}
          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Tafseer Source</Text>

            {TAFSEER_SOURCES.map((src, i) => {
              const active = src.id === selectedId;
              return (
                <TouchableOpacity
                  key={src.id}
                  style={[styles.option, i > 0 && styles.optionBorder]}
                  onPress={() => selectSource(src.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.optionLeft}>
                    <Text
                      style={[
                        styles.optionLabel,
                        src.isRtl && styles.optionLabelRtl,
                        active && styles.optionLabelActive,
                      ]}
                    >
                      {src.label}
                    </Text>
                    <View style={styles.optionLangBadge}>
                      <Text style={styles.optionLangText}>
                        {src.isRtl ? 'Arabic' : 'English'}
                      </Text>
                    </View>
                  </View>
                  {active ? (
                    <Feather name="check" size={16} color={Colors.gold} />
                  ) : null}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
    marginTop: 4,
  },

  // ── Collapse/expand header ──────────────────────────────────
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  headerDot: {
    fontSize: 7,
    color: Colors.gold,
    lineHeight: 12,
  },
  label: {
    fontFamily: Fonts.medium,
    fontSize: 10,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },

  // ── Source selector trigger ─────────────────────────────────
  sourceTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.elevated,
    marginBottom: 16,
  },
  sourceName: {
    flex: 1,
    fontFamily: Fonts.medium,
    fontSize: 13,
    color: Colors.textPrimary,
  },
  sourceNameRtl: {
    fontFamily: Fonts.arabic,
    fontSize: 17,
  },
  langBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radius.xs,
    backgroundColor: Colors.overlay,
  },
  langBadgeText: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    color: Colors.textMuted,
    letterSpacing: 0.5,
  },

  // ── Tafseer content ─────────────────────────────────────────
  content: {
    paddingBottom: 20,
  },
  tafseerText: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  tafseerTextRtl: {
    fontFamily: Fonts.arabic,
    fontSize: 18,
    lineHeight: 34,
    textAlign: 'right',
    writingDirection: 'rtl',
    color: Colors.textSecondary,
  },
  loadingText: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: Colors.textMuted,
  },

  // ── Bottom-sheet modal ──────────────────────────────────────
  modalRoot: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 40,
  },
  sheetHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    alignSelf: 'center',
    marginBottom: 20,
  },
  sheetTitle: {
    fontFamily: Fonts.medium,
    fontSize: 10,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 8,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },
  optionBorder: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
  },
  optionLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  optionLabel: {
    fontFamily: Fonts.medium,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  optionLabelRtl: {
    fontFamily: Fonts.arabic,
    fontSize: 20,
  },
  optionLabelActive: {
    color: Colors.gold,
  },
  optionLangBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radius.xs,
    backgroundColor: Colors.overlay,
  },
  optionLangText: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    color: Colors.textMuted,
    letterSpacing: 0.5,
  },
});
