import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColors, useStyles, radius, spacing } from '../theme';
import { ScreenHeader } from '../components/ScreenHeader';
import { useT, type DictKey } from '../i18n';

const ITEMS: { key: DictKey; route: string; emoji: string; bg: string }[] = [
  { key: 'insights', route: 'Insights', emoji: '📊', bg: '#5B5BFF' },
  { key: 'achievements', route: 'Achievements', emoji: '🏆', bg: '#C8FF3D' },
  { key: 'templates', route: 'Templates', emoji: '🗂', bg: '#B8A5FF' },
  { key: 'communities', route: 'Communities', emoji: '👥', bg: '#FF9F7A' },
  { key: 'mindfulness', route: 'Mindfulness', emoji: '🧘', bg: '#7AD3FF' },
  { key: 'mood', route: 'Mood', emoji: '🌤', bg: '#FFD56B' },
  { key: 'meals', route: 'Meals', emoji: '🥗', bg: '#A8E063' },
  { key: 'tips', route: 'Tips', emoji: '⏱', bg: '#FF6B9D' },
  { key: 'travel', route: 'Travel', emoji: '✈️', bg: '#5BC0EB' },
  { key: 'library', route: 'Library', emoji: '📚', bg: '#9F7AEA' },
  { key: 'vision', route: 'Vision', emoji: '🌟', bg: '#FF7A7A' },
];

export function HubScreen({ navigation }: any) {
  const t = useT();
  const lang = useT(); // not needed but ensures rerender
  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    grid: {
      flexDirection: 'row' as const, flexWrap: 'wrap' as const,
      paddingHorizontal: spacing.md, gap: spacing.sm,
    },
    card: {
      width: '48.5%' as const, aspectRatio: 1.2,
      borderRadius: radius.lg, padding: spacing.md,
      justifyContent: 'space-between' as const,
    },
    emoji: { fontSize: 32 },
    cardTitle: { color: '#0E0E0E', fontSize: 16, fontWeight: '700' as const },
  }));
  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <ScreenHeader title={t('hub')} />
        <View style={styles.grid}>
          {ITEMS.map((it) => (
            <TouchableOpacity
              key={it.key}
              style={[styles.card, { backgroundColor: it.bg }]}
              onPress={() => navigation.navigate(it.route)}
            >
              <Text style={styles.emoji}>{it.emoji}</Text>
              <Text style={styles.cardTitle}>{t(it.key)}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
