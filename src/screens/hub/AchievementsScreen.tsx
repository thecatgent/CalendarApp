import React, { useMemo } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStyles, radius, spacing } from '../../theme';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useStore, computeStreak } from '../../store';
import { useT } from '../../i18n';
import { useLang } from '../../settings';

type Achievement = { id: string; emoji: string; title: string; desc: string; unlocked: boolean; progress: number };

export function AchievementsScreen({ navigation }: any) {
  const t = useT();
  const lang = useLang();
  const tasks = useStore((s) => s.tasks);
  const habits = useStore((s) => s.habits);
  const goals = useStore((s) => s.goals);
  const meditation = useStore((s) => s.meditation);
  const trips = useStore((s) => s.trips);

  const list = useMemo<Achievement[]>(() => {
    const done = tasks.filter((x) => x.done).length;
    const maxStreak = Math.max(0, ...habits.map((h) => computeStreak(h.history)));
    const goalsDone = goals.filter((g) => g.progress >= 1).length;
    const medMin = meditation.reduce((a, b) => a + b.minutes, 0);
    const a = (id: string, emoji: string, title: [string, string], desc: [string, string], val: number, target: number): Achievement => ({
      id, emoji, title: title[lang === 'en' ? 1 : 0], desc: desc[lang === 'en' ? 1 : 0],
      progress: Math.min(1, val / target), unlocked: val >= target,
    });
    return [
      a('first', '🌱', ['Первый шаг', 'First step'], ['Выполнить 1 задачу', 'Complete 1 task'], done, 1),
      a('ten', '🌿', ['Уверенный старт', 'Solid start'], ['10 выполненных задач', '10 tasks done'], done, 10),
      a('fifty', '🌳', ['Машина продуктивности', 'Productivity machine'], ['50 задач', '50 tasks'], done, 50),
      a('hundred', '💯', ['Сотня', 'Century'], ['100 выполненных задач', '100 tasks'], done, 100),
      a('streak3', '🔥', ['Три подряд', 'Three in a row'], ['Стрик привычки 3 дня', '3-day habit streak'], maxStreak, 3),
      a('streak7', '🔥🔥', ['Неделя силы', 'Week of strength'], ['Стрик 7 дней', '7-day streak'], maxStreak, 7),
      a('streak30', '🔥🔥🔥', ['Месяц дисциплины', 'Month of discipline'], ['Стрик 30 дней', '30-day streak'], maxStreak, 30),
      a('goalfirst', '🎯', ['Достижение цели', 'Goal achiever'], ['Завершить 1 цель', 'Complete 1 goal'], goalsDone, 1),
      a('goal3', '🎯🎯', ['Стратег', 'Strategist'], ['3 завершённых цели', '3 goals'], goalsDone, 3),
      a('zen', '🧘', ['Внутренний покой', 'Inner peace'], ['60 минут медитации', '60 min meditation'], medMin, 60),
      a('zen2', '🧘‍♂️', ['Мастер фокуса', 'Focus master'], ['300 минут медитации', '300 min meditation'], medMin, 300),
      a('explorer', '✈️', ['Исследователь', 'Explorer'], ['Спланировать 1 поездку', 'Plan 1 trip'], trips.length, 1),
    ];
  }, [tasks, habits, goals, meditation, trips, lang]);

  const unlocked = list.filter((a) => a.unlocked).length;

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    grid: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, paddingHorizontal: spacing.md, gap: spacing.sm },
    card: { width: '48.5%' as const, backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, gap: 6 },
    cardLocked: { backgroundColor: c.bgElevated },
    emoji: { fontSize: 36 },
    emojiLocked: { opacity: 0.4 },
    title: { color: c.text, fontSize: 15, fontWeight: '700' as const },
    titleLocked: { color: c.textMuted },
    desc: { color: c.textMuted, fontSize: 11, minHeight: 28 },
    bar: { height: 4, backgroundColor: c.bgElevated, borderRadius: 2, marginTop: 6 },
    barFill: { height: 4, backgroundColor: c.lime, borderRadius: 2 },
  }));

  const subtitle = lang === 'ru' ? `${unlocked} из ${list.length} разблокировано` : `${unlocked} of ${list.length} unlocked`;

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <ScreenHeader title={t('achievements')} subtitle={subtitle} onBack={() => navigation.goBack()} />
        <View style={styles.grid}>
          {list.map((a) => (
            <View key={a.id} style={[styles.card, !a.unlocked && styles.cardLocked]}>
              <Text style={[{ fontSize: 36 }, !a.unlocked && styles.emojiLocked]}>{a.emoji}</Text>
              <Text style={[styles.title, !a.unlocked && styles.titleLocked]}>{a.title}</Text>
              <Text style={styles.desc}>{a.desc}</Text>
              <View style={styles.bar}>
                <View style={[styles.barFill, { width: `${a.progress * 100}%` as any }]} />
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
