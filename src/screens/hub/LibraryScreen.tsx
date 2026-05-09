import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useStyles, radius, spacing } from '../../theme';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useT } from '../../i18n';

const ITEMS = [
  { type: 'article', emoji: '📖', title: 'Atomic Habits', author: 'James Clear', tag: 'Habits', url: 'https://jamesclear.com/atomic-habits' },
  { type: 'article', emoji: '📖', title: 'Deep Work', author: 'Cal Newport', tag: 'Focus', url: 'https://www.calnewport.com/books/deep-work/' },
  { type: 'article', emoji: '📖', title: 'Getting Things Done', author: 'David Allen', tag: 'GTD', url: 'https://gettingthingsdone.com/' },
  { type: 'video', emoji: '🎬', title: 'How to stop procrastinating', author: 'TED', tag: 'Procrastination', url: 'https://www.ted.com/talks/tim_urban_inside_the_mind_of_a_master_procrastinator' },
  { type: 'video', emoji: '🎬', title: 'Power of Habit', author: 'TEDx', tag: 'Habits', url: 'https://www.ted.com' },
  { type: 'podcast', emoji: '🎙', title: 'Huberman Lab — Productivity', author: 'Andrew Huberman', tag: 'Neuroscience', url: 'https://www.hubermanlab.com' },
  { type: 'podcast', emoji: '🎙', title: 'Tim Ferriss Show', author: 'Tim Ferriss', tag: 'Interviews', url: 'https://tim.blog/podcast/' },
  { type: 'article', emoji: '📖', title: '5 Second Rule', author: 'Mel Robbins', tag: 'Motivation', url: 'https://melrobbins.com/' },
];

export function LibraryScreen({ navigation }: any) {
  const colors = useColors();
  const t = useT();
  const [filter, setFilter] = useState('all');
  const TYPES = [
    { key: 'all', label: t('all') },
    { key: 'article', label: t('books') },
    { key: 'video', label: t('videos') },
    { key: 'podcast', label: t('podcasts') },
  ];
  const list = filter === 'all' ? ITEMS : ITEMS.filter((i) => i.type === filter);

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    filters: { paddingHorizontal: spacing.md, gap: 8, paddingBottom: spacing.md },
    chip: { paddingHorizontal: spacing.md, paddingVertical: 8, backgroundColor: c.card, borderRadius: radius.pill },
    chipActive: { backgroundColor: c.lime },
    chipText: { color: c.text, fontSize: 13 },
    chipTextActive: { color: c.textOnAccent, fontWeight: '700' as const },
    card: {
      flexDirection: 'row' as const, alignItems: 'center' as const, gap: spacing.md,
      backgroundColor: c.card, borderRadius: radius.lg,
      padding: spacing.md, marginHorizontal: spacing.md, marginBottom: spacing.sm,
    },
    emoji: { fontSize: 28 },
    title: { color: c.text, fontSize: 15, fontWeight: '700' as const },
    author: { color: c.textMuted, fontSize: 12, marginTop: 2 },
    tag: { alignSelf: 'flex-start' as const, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: c.bgElevated, borderRadius: radius.sm, marginTop: 6 },
    tagText: { color: c.lavender, fontSize: 10, fontWeight: '600' as const },
  }));

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <ScreenHeader title={t('library')} subtitle={t('librarySub')} onBack={() => navigation.goBack()} />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {TYPES.map((tp) => (
            <TouchableOpacity
              key={tp.key}
              style={[styles.chip, filter === tp.key && styles.chipActive]}
              onPress={() => setFilter(tp.key)}
            >
              <Text style={[styles.chipText, filter === tp.key && styles.chipTextActive]}>{tp.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {list.map((it) => (
          <TouchableOpacity key={it.url} style={styles.card} onPress={() => Linking.openURL(it.url).catch(() => {})}>
            <Text style={styles.emoji}>{it.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{it.title}</Text>
              <Text style={styles.author}>{it.author}</Text>
              <View style={styles.tag}>
                <Text style={styles.tagText}>{it.tag}</Text>
              </View>
            </View>
            <Ionicons name="open-outline" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
