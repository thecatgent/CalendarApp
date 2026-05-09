import React, { useMemo } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStyles, radius, spacing, font, categories } from '../../theme';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useStore } from '../../store';
import { useT, categoryLabel } from '../../i18n';
import { useLang } from '../../settings';

const WD = {
  ru: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
};

export function InsightsScreen({ navigation }: any) {
  const t = useT();
  const lang = useLang();
  const tasks = useStore((s) => s.tasks);
  const events = useStore((s) => s.events);

  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((x) => x.done).length;
    const completion = total ? done / total : 0;

    const byCat: Record<string, number> = {};
    events.forEach((e) => {
      const dur = mins(e.end) - mins(e.start);
      byCat[e.category] = (byCat[e.category] || 0) + Math.max(0, dur);
    });
    const totalMin = Object.values(byCat).reduce((a, b) => a + b, 0);

    const byDow = Array(7).fill(0);
    events.forEach((e) => {
      const [y, m, d] = e.date.split('-').map(Number);
      const dow = (new Date(y, m - 1, d).getDay() + 6) % 7;
      byDow[dow] += mins(e.end) - mins(e.start);
    });
    const maxDow = Math.max(...byDow, 1);

    return { total, done, completion, byCat, totalMin, byDow, maxDow };
  }, [tasks, events]);

  const insight = aiInsight(stats, lang);

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    kpis: { flexDirection: 'row' as const, gap: spacing.sm, paddingHorizontal: spacing.md },
    kpi: { flex: 1, backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, alignItems: 'center' as const },
    kpiValue: { color: c.text, fontSize: 22, fontWeight: '800' as const },
    kpiValueAccent: { color: c.lime },
    kpiLabel: { color: c.textMuted, fontSize: 11, marginTop: 4 },
    card: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, margin: spacing.md, marginBottom: 0 },
    sectionTitle: { ...font.h2, color: c.text, marginBottom: spacing.md },
    insightText: { color: c.text, fontSize: 14, lineHeight: 20 },
    empty: { color: c.textMuted, fontSize: 13 },
    legendRow: { flexDirection: 'row' as const, alignItems: 'center' as const, marginBottom: 4 },
    dot: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
    legendLabel: { color: c.text, fontSize: 13, flex: 1 },
    legendValue: { color: c.textMuted, fontSize: 12 },
    bar: { height: 6, backgroundColor: c.bgElevated, borderRadius: 3, overflow: 'hidden' as const },
    barFill: { height: 6, borderRadius: 3 },
    chart: { flexDirection: 'row' as const, justifyContent: 'space-between' as const, height: 120, alignItems: 'flex-end' as const },
    chartCol: { flex: 1, alignItems: 'center' as const, height: '100%' as const },
    chartBarWrap: { flex: 1, justifyContent: 'flex-end' as const, width: 16 },
    chartBar: { backgroundColor: c.lime, borderTopLeftRadius: 4, borderTopRightRadius: 4, minHeight: 2 },
    chartLabel: { color: c.textMuted, fontSize: 11, marginTop: 6 },
  }));

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <ScreenHeader title={t('insights')} subtitle={t('insightsSub')} onBack={() => navigation.goBack()} />

        <View style={styles.kpis}>
          <View style={styles.kpi}>
            <Text style={styles.kpiValue}>{stats.done}/{stats.total}</Text>
            <Text style={styles.kpiLabel}>{t('tasks')}</Text>
          </View>
          <View style={styles.kpi}>
            <Text style={[styles.kpiValue, styles.kpiValueAccent]}>{Math.round(stats.completion * 100)}%</Text>
            <Text style={styles.kpiLabel}>{t('completed')}</Text>
          </View>
          <View style={styles.kpi}>
            <Text style={styles.kpiValue}>{Math.round(stats.totalMin / 60)}{lang === 'ru' ? 'ч' : 'h'}</Text>
            <Text style={styles.kpiLabel}>{t('total')}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t('aiInsight')}</Text>
          <Text style={styles.insightText}>✨ {insight}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t('byCategory')}</Text>
          {Object.keys(stats.byCat).length === 0 ? (
            <Text style={styles.empty}>{t('noData')}</Text>
          ) : (
            Object.entries(stats.byCat).map(([key, min]) => {
              const cat = categories[key as keyof typeof categories];
              const pct = stats.totalMin ? min / stats.totalMin : 0;
              return (
                <View key={key} style={{ marginBottom: 10 }}>
                  <View style={styles.legendRow}>
                    <View style={[styles.dot, { backgroundColor: cat.color }]} />
                    <Text style={styles.legendLabel}>{categoryLabel(key as any, lang)}</Text>
                    <Text style={styles.legendValue}>
                      {Math.round(min / 60)}{lang === 'ru' ? 'ч ' : 'h '}{min % 60}{lang === 'ru' ? 'м' : 'm'} · {Math.round(pct * 100)}%
                    </Text>
                  </View>
                  <View style={styles.bar}>
                    <View style={[styles.barFill, { width: `${pct * 100}%` as any, backgroundColor: cat.color }]} />
                  </View>
                </View>
              );
            })
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t('byWeekday')}</Text>
          <View style={styles.chart}>
            {stats.byDow.map((m, i) => (
              <View key={i} style={styles.chartCol}>
                <View style={styles.chartBarWrap}>
                  <View style={[styles.chartBar, { height: `${(m / stats.maxDow) * 100}%` as any }]} />
                </View>
                <Text style={styles.chartLabel}>{WD[lang][i]}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function mins(t: string) {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

function aiInsight(s: { byDow: number[]; completion: number; totalMin: number }, lang: 'ru' | 'en'): string {
  const peakDow = s.byDow.indexOf(Math.max(...s.byDow));
  const dayRu = ['понедельник', 'вторник', 'среду', 'четверг', 'пятницу', 'субботу', 'воскресенье'][peakDow];
  const dayEn = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][peakDow];
  if (lang === 'ru') {
    if (s.totalMin === 0) return 'Добавьте события — и здесь появятся инсайты по вашему времени.';
    if (s.completion > 0.8) return `Отличная неделя — вы завершаете ${Math.round(s.completion * 100)}% задач.`;
    if (s.completion < 0.3) return 'Возможно, задач слишком много. Попробуйте перенести часть на завтра.';
    return `Самая высокая нагрузка — на ${dayRu}. Не планируйте на этот день критичные дела.`;
  }
  if (s.totalMin === 0) return 'Add events — insights about your time will appear here.';
  if (s.completion > 0.8) return `Great week — you complete ${Math.round(s.completion * 100)}% of tasks.`;
  if (s.completion < 0.3) return 'Maybe too many tasks. Try moving some to tomorrow.';
  return `Heaviest load is on ${dayEn}. Avoid critical work on that day.`;
}
