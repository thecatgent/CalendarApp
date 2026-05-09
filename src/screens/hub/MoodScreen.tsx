import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColors, useStyles, radius, spacing, font } from '../../theme';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useStore, dateKey } from '../../store';
import { useT } from '../../i18n';
import { useLang } from '../../settings';

export function MoodScreen({ navigation }: any) {
  const colors = useColors();
  const t = useT();
  const lang = useLang();
  const moods = useStore((s) => s.moods);
  const setMood = useStore((s) => s.setMood);
  const today = dateKey(new Date());
  const todayMood = moods.find((m) => m.date === today);

  const [score, setScore] = useState<1 | 2 | 3 | 4 | 5>(todayMood?.score ?? 3);
  const [note, setNote] = useState(todayMood?.note ?? '');

  const MOODS = [
    { score: 1, emoji: '😞', label: t('moodBad'), color: '#FF6B6B' },
    { score: 2, emoji: '😕', label: t('moodMeh'), color: '#FFA86B' },
    { score: 3, emoji: '😐', label: t('moodOk'), color: '#FFD56B' },
    { score: 4, emoji: '🙂', label: t('moodGood'), color: '#A8E063' },
    { score: 5, emoji: '😄', label: t('moodGreat'), color: '#C8FF3D' },
  ] as const;

  const heat = useMemo(() => {
    const out: { date: string; score?: number }[] = [];
    const now = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const k = dateKey(d);
      const m = moods.find((x) => x.date === k);
      out.push({ date: k, score: m?.score });
    }
    return out;
  }, [moods]);

  const avg = moods.length ? moods.reduce((a, b) => a + b.score, 0) / moods.length : 0;

  const save = () => setMood({ date: today, score, note: note.trim() || undefined });

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    card: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, margin: spacing.md, marginBottom: 0 },
    sectionTitle: { ...font.h2, color: c.text, marginBottom: spacing.md },
    moodRow: { flexDirection: 'row' as const, gap: 6, marginBottom: spacing.md },
    moodBtn: {
      flex: 1, alignItems: 'center' as const, paddingVertical: 10, gap: 4,
      backgroundColor: c.bgElevated, borderRadius: radius.md,
    },
    moodEmoji: { fontSize: 24 },
    moodLabel: { color: c.textMuted, fontSize: 10, fontWeight: '600' as const },
    moodLabelActive: { color: c.textOnAccent },
    input: {
      backgroundColor: c.bgElevated, borderRadius: radius.md,
      padding: spacing.md, color: c.text, fontSize: 14, minHeight: 60, marginBottom: spacing.md,
    },
    save: { height: 44, borderRadius: radius.pill, backgroundColor: c.lime, alignItems: 'center' as const, justifyContent: 'center' as const },
    saveText: { color: c.textOnAccent, fontWeight: '700' as const },
    heatmap: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: 6 },
    heatCell: { width: 24, height: 24, borderRadius: 6 },
    historyRow: {
      flexDirection: 'row' as const, alignItems: 'center' as const, gap: 8,
      paddingVertical: 6, borderBottomWidth: 0.5, borderBottomColor: c.border,
    },
    historyDate: { color: c.textMuted, fontSize: 12, width: 90 },
    historyEmoji: { fontSize: 18 },
    historyNote: { color: c.text, fontSize: 13, flex: 1 },
  }));

  const subtitle = lang === 'ru' ? `Средний балл: ${avg ? avg.toFixed(1) : '—'}` : `Average: ${avg ? avg.toFixed(1) : '—'}`;

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <ScreenHeader title={t('mood')} subtitle={subtitle} onBack={() => navigation.goBack()} />

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t('howToday')}</Text>
          <View style={styles.moodRow}>
            {MOODS.map((m) => (
              <TouchableOpacity
                key={m.score}
                style={[styles.moodBtn, m.score === score && { backgroundColor: m.color }]}
                onPress={() => setScore(m.score as any)}
              >
                <Text style={styles.moodEmoji}>{m.emoji}</Text>
                <Text style={[styles.moodLabel, m.score === score && styles.moodLabelActive]}>{m.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder={t('moodNotePh')}
            placeholderTextColor={colors.textMuted}
            multiline
            style={styles.input}
          />

          <TouchableOpacity style={styles.save} onPress={save}>
            <Text style={styles.saveText}>{t('save')}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t('last30')}</Text>
          <View style={styles.heatmap}>
            {heat.map((h, i) => {
              const m = h.score ? MOODS[h.score - 1] : null;
              return <View key={i} style={[styles.heatCell, { backgroundColor: m?.color ?? colors.bgElevated }]} />;
            })}
          </View>
        </View>

        {moods.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>{t('historyT')}</Text>
            {moods.slice(0, 7).map((m) => {
              const mood = MOODS[m.score - 1];
              return (
                <View key={m.date} style={styles.historyRow}>
                  <Text style={styles.historyDate}>{m.date}</Text>
                  <Text style={styles.historyEmoji}>{mood.emoji}</Text>
                  {m.note && <Text style={styles.historyNote}>{m.note}</Text>}
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
