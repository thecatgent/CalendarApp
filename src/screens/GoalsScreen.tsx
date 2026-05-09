import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useStyles, radius, spacing, font } from '../theme';
import { useStore, dateKey, computeStreak, last30 } from '../store';
import { AddGoalSheet, AddHabitSheet } from '../components/AddSheets';
import { useT } from '../i18n';
import { useLang } from '../settings';

export function GoalsScreen() {
  const colors = useColors();
  const t = useT();
  const lang = useLang();
  const goals = useStore((s) => s.goals);
  const habits = useStore((s) => s.habits);
  const bumpGoal = useStore((s) => s.bumpGoal);
  const removeGoal = useStore((s) => s.removeGoal);
  const toggleHabit = useStore((s) => s.toggleHabit);
  const removeHabit = useStore((s) => s.removeHabit);

  const [addGoal, setAddGoal] = useState(false);
  const [addHabit, setAddHabit] = useState(false);

  const today = dateKey(new Date());

  const confirmRemove = (label: string, onYes: () => void) =>
    Alert.alert(t('deleteQ'), label, [
      { text: t('cancel'), style: 'cancel' },
      { text: t('delete'), style: 'destructive', onPress: onYes },
    ]);

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    header: { padding: spacing.lg },
    title: { ...font.title, color: c.text },
    section: { paddingHorizontal: spacing.md, marginTop: spacing.md },
    sectionHead: {
      flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'center' as const,
      marginBottom: spacing.md, paddingHorizontal: spacing.xs,
    },
    sectionTitle: { ...font.h2, color: c.text },
    addBtn: {
      width: 30, height: 30, borderRadius: 15, backgroundColor: c.lime,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    goalCard: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, marginBottom: spacing.sm },
    goalRow: { flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'center' as const },
    goalTitle: { color: c.text, fontSize: 15, fontWeight: '600' as const, flex: 1 },
    goalPct: { color: c.lime, fontSize: 16, fontWeight: '800' as const },
    bar: { height: 8, backgroundColor: c.border, borderRadius: 4, marginVertical: spacing.sm, overflow: 'hidden' as const },
    barFill: { height: 8, backgroundColor: c.lime, borderRadius: 4 },
    goalDeadline: { color: c.textMuted, fontSize: 12 },
    bumpRow: { flexDirection: 'row' as const, gap: 6 },
    bump: {
      width: 28, height: 28, borderRadius: 14, backgroundColor: c.bgElevated,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    habitCard: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, marginBottom: spacing.sm },
    habitHead: { flexDirection: 'row' as const, alignItems: 'center' as const, marginBottom: spacing.md, gap: spacing.sm },
    habitIcon: { fontSize: 28 },
    habitName: { color: c.text, fontSize: 16, fontWeight: '600' as const },
    habitStreak: { color: c.textMuted, fontSize: 12, marginTop: 2 },
    todayBtn: {
      width: 36, height: 36, borderRadius: 18, backgroundColor: c.bgElevated,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    todayBtnOn: { backgroundColor: c.lime },
    heatmap: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: 4 },
    heatCell: { width: 12, height: 12, borderRadius: 3 },
    empty: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.lg, alignItems: 'center' as const },
    emptyText: { color: c.textMuted },
    hint: { color: c.textMuted, fontSize: 11, textAlign: 'center' as const, marginTop: spacing.md },
  }));

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <View style={styles.header}>
          <Text style={styles.title}>{t('goals')}</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>{t('longTerm')}</Text>
            <TouchableOpacity onPress={() => setAddGoal(true)} style={styles.addBtn}>
              <Ionicons name="add" size={18} color={colors.textOnAccent} />
            </TouchableOpacity>
          </View>
          {goals.map((g) => (
            <TouchableOpacity
              key={g.id}
              style={styles.goalCard}
              onLongPress={() => confirmRemove(g.title, () => removeGoal(g.id))}
              activeOpacity={1}
            >
              <View style={styles.goalRow}>
                <Text style={styles.goalTitle}>{g.title}</Text>
                <Text style={styles.goalPct}>{Math.round(g.progress * 100)}%</Text>
              </View>
              <View style={styles.bar}>
                <View style={[styles.barFill, { width: `${g.progress * 100}%` as any }]} />
              </View>
              <View style={styles.goalRow}>
                <Text style={styles.goalDeadline}>{g.deadline}</Text>
                <View style={styles.bumpRow}>
                  <TouchableOpacity style={styles.bump} onPress={() => bumpGoal(g.id, -0.1)}>
                    <Ionicons name="remove" size={16} color={colors.text} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.bump} onPress={() => bumpGoal(g.id, 0.1)}>
                    <Ionicons name="add" size={16} color={colors.text} />
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>{t('habits')}</Text>
            <TouchableOpacity onPress={() => setAddHabit(true)} style={styles.addBtn}>
              <Ionicons name="add" size={18} color={colors.textOnAccent} />
            </TouchableOpacity>
          </View>
          {habits.map((h) => {
            const streak = computeStreak(h.history);
            const doneToday = !!h.history[today];
            const heat = last30(h.history);
            return (
              <TouchableOpacity
                key={h.id}
                style={styles.habitCard}
                onLongPress={() => confirmRemove(h.name, () => removeHabit(h.id))}
                activeOpacity={1}
              >
                <View style={styles.habitHead}>
                  <Text style={styles.habitIcon}>{h.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.habitName}>{h.name}</Text>
                    <Text style={styles.habitStreak}>🔥 {streak} {streakWord(streak, lang)}</Text>
                  </View>
                  <TouchableOpacity
                    style={[styles.todayBtn, doneToday && styles.todayBtnOn]}
                    onPress={() => toggleHabit(h.id, today)}
                  >
                    <Ionicons
                      name={doneToday ? 'checkmark' : 'add'}
                      size={20}
                      color={doneToday ? colors.textOnAccent : colors.text}
                    />
                  </TouchableOpacity>
                </View>
                <View style={styles.heatmap}>
                  {heat.map((on, i) => (
                    <View key={i} style={[styles.heatCell, { backgroundColor: on ? colors.lime : colors.border }]} />
                  ))}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.hint}>{t('longPressDelete')}</Text>
      </ScrollView>

      <AddGoalSheet visible={addGoal} onClose={() => setAddGoal(false)} />
      <AddHabitSheet visible={addHabit} onClose={() => setAddHabit(false)} />
    </SafeAreaView>
  );
}

function streakWord(n: number, lang: 'ru' | 'en') {
  if (lang === 'en') return n === 1 ? 'day' : 'days';
  const m = n % 10, n100 = n % 100;
  if (n100 >= 11 && n100 <= 14) return 'дней';
  if (m === 1) return 'день';
  if (m >= 2 && m <= 4) return 'дня';
  return 'дней';
}
