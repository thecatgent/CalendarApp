import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useStyles, radius, spacing, font } from '../../theme';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useStore, dateKey, Task } from '../../store';
import { useT } from '../../i18n';
import { useLang } from '../../settings';

export function TipsScreen({ navigation }: any) {
  const t = useT();
  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
  }));
  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <ScreenHeader title={t('tips')} subtitle={t('tipsSub')} onBack={() => navigation.goBack()} />
        <Pomodoro />
        <Eisenhower />
        <TipCards />
      </ScrollView>
    </SafeAreaView>
  );
}

function Pomodoro() {
  const t = useT();
  const colors = useColors();
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<'focus' | 'break'>('focus');

  useEffect(() => {
    if (!running) return;
    if (seconds <= 0) {
      const next = phase === 'focus' ? 'break' : 'focus';
      setPhase(next);
      setSeconds(next === 'focus' ? 25 * 60 : 5 * 60);
      return;
    }
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [running, seconds]);

  const fmt = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  const styles = useStyles((c) => ({
    card: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, margin: spacing.md, marginBottom: 0 },
    sectionTitle: { ...font.h2, color: c.text, marginBottom: spacing.sm },
    phaseLabel: { color: c.lime, fontSize: 13, fontWeight: '600' as const },
    timer: { color: c.text, fontSize: 56, fontWeight: '800' as const, textAlign: 'center' as const, marginVertical: spacing.md },
    btnRow: { flexDirection: 'row' as const, gap: spacing.sm },
    primaryBtn: {
      flex: 1, height: 44, flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'center' as const, gap: 6,
      backgroundColor: c.lime, borderRadius: radius.pill,
    },
    pauseBtn: { backgroundColor: c.lavender },
    primaryBtnText: { color: c.textOnAccent, fontWeight: '700' as const },
    secondaryBtn: {
      width: 44, height: 44, borderRadius: 22, backgroundColor: c.bgElevated,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
  }));

  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>{t('pomodoro')}</Text>
      <Text style={styles.phaseLabel}>{phase === 'focus' ? t('focus25') : t('break5')}</Text>
      <Text style={styles.timer}>{fmt}</Text>
      <View style={styles.btnRow}>
        <TouchableOpacity style={[styles.primaryBtn, running && styles.pauseBtn]} onPress={() => setRunning(!running)}>
          <Ionicons name={running ? 'pause' : 'play'} size={18} color={colors.textOnAccent} />
          <Text style={styles.primaryBtnText}>{running ? t('pause') : t('startBtn')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn} onPress={() => { setRunning(false); setPhase('focus'); setSeconds(25 * 60); }}>
          <Ionicons name="refresh" size={18} color={colors.text} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Eisenhower() {
  const t = useT();
  const today = dateKey(new Date());
  const tasks = useStore((s) => s.tasks).filter((x) => x.date === today);
  const setImp = useStore((s) => s.setTaskImportance);

  const QUADRANTS: { key: NonNullable<Task['importance']>; label: string; desc: string; color: string }[] = [
    { key: 'urgent-important', label: t('qUrgentImp'), desc: t('qUrgentImpDesc'), color: '#FF6B6B' },
    { key: 'important', label: t('qImp'), desc: t('qImpDesc'), color: '#C8FF3D' },
    { key: 'urgent', label: t('qUrgent'), desc: t('qUrgentDesc'), color: '#FFD56B' },
    { key: 'neither', label: t('qNeither'), desc: t('qNeitherDesc'), color: '#8A8A8A' },
  ];

  const styles = useStyles((c) => ({
    card: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, margin: spacing.md, marginBottom: 0 },
    sectionTitle: { ...font.h2, color: c.text, marginBottom: spacing.sm },
    matrixHint: { color: c.textMuted, fontSize: 11, marginBottom: spacing.sm },
    matrix: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: 8 },
    quad: { width: '48.5%' as const, minHeight: 120, borderWidth: 1, borderRadius: radius.md, padding: 10 },
    quadLabel: { fontSize: 11, fontWeight: '700' as const },
    quadDesc: { color: c.textMuted, fontSize: 10, marginTop: 2 },
    quadTask: { backgroundColor: c.bgElevated, borderRadius: 6, padding: 6 },
    quadTaskText: { color: c.text, fontSize: 11 },
  }));

  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>{t('eisenhower')}</Text>
      <Text style={styles.matrixHint}>{t('eisenhowerHint')}</Text>
      <View style={styles.matrix}>
        {QUADRANTS.map((q) => {
          const list = tasks.filter((x) => (x.importance ?? 'neither') === q.key);
          return (
            <View key={q.key} style={[styles.quad, { borderColor: q.color }]}>
              <Text style={[styles.quadLabel, { color: q.color }]}>{q.label}</Text>
              <Text style={styles.quadDesc}>{q.desc}</Text>
              <View style={{ marginTop: 6, gap: 4 }}>
                {list.map((x) => (
                  <TouchableOpacity
                    key={x.id}
                    style={styles.quadTask}
                    onPress={() => {
                      const idx = QUADRANTS.findIndex((qq) => qq.key === q.key);
                      const next = QUADRANTS[(idx + 1) % QUADRANTS.length].key;
                      setImp(x.id, next);
                    }}
                  >
                    <Text style={styles.quadTaskText} numberOfLines={2}>{x.title}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

function TipCards() {
  const t = useT();
  const lang = useLang();
  const ru = [
    { t: 'Метод Помидора', d: '25 мин фокуса + 5 мин перерыв. После 4 циклов — длинный перерыв 15-30 мин.' },
    { t: 'Правило 2 минут', d: 'Если задача занимает <2 мин — сделайте её сразу.' },
    { t: 'Time-blocking', d: 'Разбивайте день на блоки времени, посвящённые одной деятельности.' },
    { t: 'Eat the frog', d: 'Самую неприятную задачу делайте первой утром.' },
    { t: 'GTD: захват', d: 'Записывайте все идеи в одно место.' },
  ];
  const en = [
    { t: 'Pomodoro', d: '25 min focus + 5 min break. After 4 cycles — long break 15-30 min.' },
    { t: '2-minute rule', d: 'If a task takes <2 min — do it immediately.' },
    { t: 'Time-blocking', d: 'Split your day into focused blocks for one activity each.' },
    { t: 'Eat the frog', d: 'Do the most unpleasant task first thing in the morning.' },
    { t: 'GTD capture', d: 'Capture all ideas into one place.' },
  ];
  const tips = lang === 'en' ? en : ru;
  const styles = useStyles((c) => ({
    card: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, margin: spacing.md, marginBottom: 0 },
    sectionTitle: { ...font.h2, color: c.text, marginBottom: spacing.sm },
    tip: { backgroundColor: c.bgElevated, borderRadius: radius.md, padding: spacing.sm, marginBottom: 6 },
    tipTitle: { color: c.text, fontSize: 14, fontWeight: '700' as const },
    tipDesc: { color: c.textMuted, fontSize: 12, marginTop: 4, lineHeight: 17 },
  }));
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>{t('techniques')}</Text>
      {tips.map((tip) => (
        <View key={tip.t} style={styles.tip}>
          <Text style={styles.tipTitle}>{tip.t}</Text>
          <Text style={styles.tipDesc}>{tip.d}</Text>
        </View>
      ))}
    </View>
  );
}
