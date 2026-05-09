import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useStyles, radius, spacing, font, categories } from '../theme';
import { DateStrip } from '../components/DateStrip';
import { useStore, dateKey } from '../store';
import { AddPickerSheet, AddTaskSheet, AddEventSheet } from '../components/AddSheets';
import { useT, categoryLabel } from '../i18n';
import { useLang } from '../settings';

const MONTHS_RU = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const MONTHS_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export function TodayScreen() {
  const colors = useColors();
  const t = useT();
  const lang = useLang();
  const [selected, setSelected] = useState(dateKey(new Date()));
  const [picker, setPicker] = useState(false);
  const [addTask, setAddTask] = useState(false);
  const [addEvent, setAddEvent] = useState(false);

  const tasks = useStore((s) => s.tasks);
  const events = useStore((s) => s.events);
  const toggleTask = useStore((s) => s.toggleTask);
  const removeTask = useStore((s) => s.removeTask);
  const removeEvent = useStore((s) => s.removeEvent);

  const dayDate = useMemo(() => {
    const [y, m, d] = selected.split('-').map(Number);
    return new Date(y, m - 1, d);
  }, [selected]);

  const dayTasks = tasks.filter((x) => x.date === selected);
  const dayEvents = events.filter((e) => e.date === selected).sort((a, b) => a.start.localeCompare(b.start));

  const suggestion = useMemo(
    () => smartSuggestion(dayTasks.length, dayEvents.length, dayDate, lang),
    [dayTasks.length, dayEvents.length, dayDate, lang]
  );

  const confirmDelete = (label: string, onYes: () => void) =>
    Alert.alert(t('deleteQ'), label, [
      { text: t('cancel'), style: 'cancel' },
      { text: t('delete'), style: 'destructive', onPress: onYes },
    ]);

  const isTodayKey = selected === dateKey(new Date());
  const months = lang === 'ru' ? MONTHS_RU : MONTHS_EN;

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    header: {
      flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'center' as const,
      padding: spacing.lg, paddingBottom: spacing.md,
    },
    greeting: { color: c.textMuted, fontSize: 14 },
    month: { color: c.text, fontSize: 22, fontWeight: '700' as const, textTransform: 'capitalize' as const },
    bigDay: { color: c.lime, fontSize: 64, fontWeight: '800' as const, letterSpacing: -2 },
    section: { paddingHorizontal: spacing.md, marginTop: spacing.lg },
    sectionHead: {
      flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'center' as const,
      marginBottom: spacing.md, paddingHorizontal: spacing.xs,
    },
    sectionTitle: { ...font.h2, color: c.text },
    sectionCount: { color: c.lime, fontSize: 14, fontWeight: '700' as const },
    tasksCard: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, gap: spacing.md },
    taskRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: spacing.md },
    checkbox: {
      width: 24, height: 24, borderRadius: 8,
      borderWidth: 2, borderColor: c.border,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    checkboxOn: { backgroundColor: c.lime, borderColor: c.lime },
    taskText: { color: c.text, fontSize: 15, flex: 1 },
    taskTextDone: { color: c.textMuted, textDecorationLine: 'line-through' as const },
    eventRow: { flexDirection: 'row' as const, gap: spacing.md, marginBottom: spacing.sm },
    eventTime: { width: 56 },
    eventTimeText: { color: c.text, fontWeight: '600' as const, fontSize: 14 },
    eventTimeEnd: { color: c.textMuted, fontSize: 12, marginTop: 2 },
    eventCard: {
      flex: 1, backgroundColor: c.card, borderRadius: radius.md,
      padding: spacing.md, borderLeftWidth: 4,
    },
    eventTitle: { color: c.text, fontSize: 15, fontWeight: '600' as const },
    eventMeta: { flexDirection: 'row' as const, alignItems: 'center' as const, marginTop: 6 },
    dot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
    eventCategory: { color: c.textMuted, fontSize: 12 },
    eventLocation: { color: c.textMuted, fontSize: 12 },
    empty: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.lg, alignItems: 'center' as const },
    emptyText: { color: c.textMuted, fontSize: 13 },
    hint: { color: c.textMuted, fontSize: 11, textAlign: 'center' as const, marginTop: spacing.md },
    suggest: {
      flexDirection: 'row' as const, alignItems: 'center' as const, gap: 8,
      marginHorizontal: spacing.md, marginTop: spacing.md,
      backgroundColor: c.lavender, borderRadius: radius.md, padding: spacing.md,
    },
    suggestEmoji: { fontSize: 18 },
    suggestText: { color: c.textOnAccent, fontSize: 13, flex: 1, fontWeight: '500' as const },
    fab: {
      position: 'absolute' as const, right: spacing.lg, bottom: 100,
      width: 60, height: 60, borderRadius: 30, backgroundColor: c.lime,
      alignItems: 'center' as const, justifyContent: 'center' as const,
      shadowColor: c.lime, shadowOpacity: 0.4, shadowRadius: 16,
      shadowOffset: { width: 0, height: 4 }, elevation: 8,
    },
    micFab: {
      position: 'absolute' as const, right: spacing.lg + 70, bottom: 100,
      width: 50, height: 50, borderRadius: 25,
      backgroundColor: c.card, borderWidth: 1, borderColor: c.border,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
  }));

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{isTodayKey ? t('today') : lang === 'ru' ? 'Выбрано' : 'Selected'}</Text>
            <Text style={styles.month}>{months[dayDate.getMonth()]}</Text>
          </View>
          <Text style={styles.bigDay}>{dayDate.getDate()}</Text>
        </View>

        <DateStrip selected={selected} onSelect={setSelected} />

        {suggestion && (
          <View style={styles.suggest}>
            <Text style={styles.suggestEmoji}>✨</Text>
            <Text style={styles.suggestText}>{suggestion}</Text>
          </View>
        )}

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>{t('todoList')}</Text>
            <Text style={styles.sectionCount}>{dayTasks.filter((x) => x.done).length}/{dayTasks.length}</Text>
          </View>
          {dayTasks.length === 0 ? (
            <View style={styles.empty}><Text style={styles.emptyText}>{t('noTasks')}</Text></View>
          ) : (
            <View style={styles.tasksCard}>
              {dayTasks.map((x) => (
                <TouchableOpacity
                  key={x.id}
                  style={styles.taskRow}
                  onPress={() => toggleTask(x.id)}
                  onLongPress={() => confirmDelete(x.title, () => removeTask(x.id))}
                >
                  <View style={[styles.checkbox, x.done && styles.checkboxOn]}>
                    {x.done && <Ionicons name="checkmark" size={16} color={colors.textOnAccent} />}
                  </View>
                  <Text style={[styles.taskText, x.done && styles.taskTextDone]}>{x.title}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>{t('schedule')}</Text>
            <Text style={styles.sectionCount}>{dayEvents.length}</Text>
          </View>
          {dayEvents.length === 0 ? (
            <View style={styles.empty}><Text style={styles.emptyText}>{t('noEvents')}</Text></View>
          ) : (
            dayEvents.map((e) => {
              const cat = categories[e.category];
              return (
                <TouchableOpacity
                  key={e.id}
                  onLongPress={() => confirmDelete(e.title, () => removeEvent(e.id))}
                  style={styles.eventRow}
                >
                  <View style={styles.eventTime}>
                    <Text style={styles.eventTimeText}>{e.start}</Text>
                    <Text style={styles.eventTimeEnd}>{e.end}</Text>
                  </View>
                  <View style={[styles.eventCard, { borderLeftColor: cat.color }]}>
                    <Text style={styles.eventTitle}>{e.title}</Text>
                    <View style={styles.eventMeta}>
                      <View style={[styles.dot, { backgroundColor: cat.color }]} />
                      <Text style={styles.eventCategory}>{categoryLabel(e.category, lang)}</Text>
                      {e.location ? <Text style={styles.eventLocation}> · {e.location}</Text> : null}
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </View>

        <Text style={styles.hint}>{t('longPressDelete')}</Text>
      </ScrollView>

      <TouchableOpacity
        style={styles.micFab}
        activeOpacity={0.85}
        onPress={() => Alert.alert(t('voiceTitle'), t('voiceMsg'), [{ text: 'OK' }])}
      >
        <Ionicons name="mic" size={20} color={colors.text} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.fab} activeOpacity={0.85} onPress={() => setPicker(true)}>
        <Ionicons name="add" size={32} color={colors.textOnAccent} />
      </TouchableOpacity>

      <AddPickerSheet
        visible={picker}
        onClose={() => setPicker(false)}
        onPick={(kind) => {
          setPicker(false);
          setTimeout(() => (kind === 'task' ? setAddTask(true) : setAddEvent(true)), 200);
        }}
      />
      <AddTaskSheet visible={addTask} onClose={() => setAddTask(false)} date={selected} />
      <AddEventSheet visible={addEvent} onClose={() => setAddEvent(false)} date={selected} />
    </SafeAreaView>
  );
}

function smartSuggestion(taskCount: number, eventCount: number, date: Date, lang: 'ru' | 'en'): string | null {
  const hour = new Date().getHours();
  const isDayToday = dateKey(date) === dateKey(new Date());
  if (!isDayToday) return null;
  const ru = {
    empty: 'День пуст. Идеально для глубокой работы или отдыха.',
    overload: 'Задач много — выделите 3 главных и сфокусируйтесь.',
    morning: 'Начало дня — лучшее время для самой сложной задачи.',
    afternoon: 'Постобеденный спад — займитесь рутиной или сделайте перерыв.',
    evening: 'Скоро вечер — самое время отметить выполненное и записать рефлексию.',
  };
  const en = {
    empty: 'Day is clear. Perfect for deep work or rest.',
    overload: 'Lots of tasks — pick top 3 and focus.',
    morning: 'Mornings are best for your hardest task.',
    afternoon: 'Post-lunch slump — do routine or take a break.',
    evening: 'Evening — review what is done and reflect.',
  };
  const m = lang === 'ru' ? ru : en;
  if (taskCount === 0 && eventCount === 0) return m.empty;
  if (taskCount > 7) return m.overload;
  if (hour < 10) return m.morning;
  if (hour >= 14 && hour < 16) return m.afternoon;
  if (hour >= 20) return m.evening;
  return null;
}
