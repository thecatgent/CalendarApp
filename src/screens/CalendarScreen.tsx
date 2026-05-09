import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useStyles, radius, spacing, font, categories } from '../theme';
import { useStore, dateKey } from '../store';
import { AddEventSheet } from '../components/AddSheets';
import { useT, categoryLabel } from '../i18n';
import { useLang } from '../settings';

const WD = {
  ru: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
};
const MONTHS = {
  ru: ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'],
  en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
};

export function CalendarScreen() {
  const colors = useColors();
  const t = useT();
  const lang = useLang();
  const today = new Date();
  const [cursor, setCursor] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState(dateKey(today));
  const [addOpen, setAddOpen] = useState(false);

  const events = useStore((s) => s.events);
  const removeEvent = useStore((s) => s.removeEvent);

  const weeks = useMemo(() => buildWeeks(cursor), [cursor]);
  const eventDates = useMemo(() => new Set(events.map((e) => e.date)), [events]);

  const dayEvents = events.filter((e) => e.date === selected).sort((a, b) => a.start.localeCompare(b.start));

  const shift = (n: number) => {
    const d = new Date(cursor);
    d.setMonth(d.getMonth() + n);
    setCursor(d);
  };

  const monthLabel = `${MONTHS[lang][cursor.getMonth()]} ${cursor.getFullYear()}`;
  const todayKey = dateKey(today);

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    header: {
      flexDirection: 'row' as const, justifyContent: 'space-between' as const,
      padding: spacing.lg, alignItems: 'center' as const,
    },
    title: { ...font.title, color: c.text },
    iconBtn: {
      width: 40, height: 40, borderRadius: 20, backgroundColor: c.lime,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    monthBar: {
      flexDirection: 'row' as const, justifyContent: 'space-between' as const,
      paddingHorizontal: spacing.lg, alignItems: 'center' as const, marginBottom: spacing.md,
    },
    navBtn: {
      width: 36, height: 36, borderRadius: 18, backgroundColor: c.card,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    monthText: { color: c.text, fontSize: 18, fontWeight: '700' as const },
    weekdays: { flexDirection: 'row' as const, paddingHorizontal: spacing.md, marginBottom: spacing.sm },
    weekdayCell: { flex: 1, alignItems: 'center' as const },
    weekdayLabel: { color: c.textMuted, fontSize: 12, fontWeight: '600' as const },
    gridWrap: { paddingHorizontal: spacing.md },
    weekRow: { flexDirection: 'row' as const },
    cell: { flex: 1, aspectRatio: 1, padding: 2 },
    cellInner: {
      flex: 1, borderRadius: 14,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    cellSelected: { backgroundColor: c.lime },
    cellToday: { borderWidth: 1, borderColor: c.lavender },
    cellText: { color: c.text, fontSize: 15, fontWeight: '500' as const },
    cellTextSelected: { color: c.textOnAccent, fontWeight: '700' as const },
    cellTextToday: { color: c.lavender },
    eventDot: {
      position: 'absolute' as const, bottom: 6,
      width: 4, height: 4, borderRadius: 2, backgroundColor: c.lime,
    },
    eventsHeader: {
      flexDirection: 'row' as const, justifyContent: 'space-between' as const,
      paddingHorizontal: spacing.lg, marginTop: spacing.lg, marginBottom: spacing.md,
    },
    sectionTitle: { ...font.h2, color: c.text },
    sectionCount: { color: c.lime, fontSize: 16, fontWeight: '700' as const },
    empty: {
      margin: spacing.md, padding: spacing.lg, backgroundColor: c.card,
      borderRadius: radius.lg, alignItems: 'center' as const, gap: 12,
    },
    emptyText: { color: c.textMuted },
    emptyBtn: {
      paddingHorizontal: 18, paddingVertical: 10,
      backgroundColor: c.lime, borderRadius: radius.pill,
    },
    emptyBtnText: { color: c.textOnAccent, fontWeight: '700' as const, fontSize: 13 },
    event: {
      backgroundColor: c.card, marginHorizontal: spacing.md, marginBottom: spacing.sm,
      padding: spacing.md, borderRadius: radius.md, borderLeftWidth: 4,
    },
    eventTime: { color: c.textMuted, fontSize: 12, marginBottom: 4 },
    eventTitle: { color: c.text, fontSize: 15, fontWeight: '600' as const },
    eventCat: { fontSize: 12, marginTop: 4, fontWeight: '600' as const },
    eventLoc: { color: c.textMuted, fontSize: 12, marginTop: 2 },
  }));

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <View style={styles.header}>
          <Text style={styles.title}>{t('calendar')}</Text>
          <TouchableOpacity style={styles.iconBtn} onPress={() => setAddOpen(true)}>
            <Ionicons name="add" size={22} color={colors.textOnAccent} />
          </TouchableOpacity>
        </View>

        <View style={styles.monthBar}>
          <TouchableOpacity onPress={() => shift(-1)} style={styles.navBtn}>
            <Ionicons name="chevron-back" size={20} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.monthText}>{monthLabel}</Text>
          <TouchableOpacity onPress={() => shift(1)} style={styles.navBtn}>
            <Ionicons name="chevron-forward" size={20} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.weekdays}>
          {WD[lang].map((w) => (
            <View key={w} style={styles.weekdayCell}>
              <Text style={styles.weekdayLabel}>{w}</Text>
            </View>
          ))}
        </View>

        <View style={styles.gridWrap}>
          {weeks.map((week, wi) => (
            <View key={wi} style={styles.weekRow}>
              {week.map((cell, ci) => {
                if (!cell) return <View key={ci} style={styles.cell} />;
                const k = dateKey(cell);
                const isSelected = k === selected;
                const isToday = k === todayKey;
                const hasEvents = eventDates.has(k);
                return (
                  <TouchableOpacity key={ci} style={styles.cell} onPress={() => setSelected(k)}>
                    <View
                      style={[
                        styles.cellInner,
                        isSelected && styles.cellSelected,
                        isToday && !isSelected && styles.cellToday,
                      ]}
                    >
                      <Text
                        style={[
                          styles.cellText,
                          isSelected && styles.cellTextSelected,
                          isToday && !isSelected && styles.cellTextToday,
                        ]}
                      >
                        {cell.getDate()}
                      </Text>
                      {hasEvents && !isSelected && <View style={styles.eventDot} />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>

        <View style={styles.eventsHeader}>
          <Text style={styles.sectionTitle}>{t('events')}</Text>
          <Text style={styles.sectionCount}>{dayEvents.length}</Text>
        </View>

        {dayEvents.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>{t('noEvents')}</Text>
            <TouchableOpacity style={styles.emptyBtn} onPress={() => setAddOpen(true)}>
              <Text style={styles.emptyBtnText}>+ {t('add')}</Text>
            </TouchableOpacity>
          </View>
        ) : (
          dayEvents.map((e) => {
            const cat = categories[e.category];
            return (
              <TouchableOpacity
                key={e.id}
                style={[styles.event, { borderLeftColor: cat.color }]}
                onLongPress={() =>
                  Alert.alert(t('deleteQ'), e.title, [
                    { text: t('cancel'), style: 'cancel' },
                    { text: t('delete'), style: 'destructive', onPress: () => removeEvent(e.id) },
                  ])
                }
              >
                <Text style={styles.eventTime}>{e.start} – {e.end}</Text>
                <Text style={styles.eventTitle}>{e.title}</Text>
                <Text style={[styles.eventCat, { color: cat.color }]}>{categoryLabel(e.category, lang)}</Text>
                {e.location ? <Text style={styles.eventLoc}>{e.location}</Text> : null}
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>

      <AddEventSheet visible={addOpen} onClose={() => setAddOpen(false)} date={selected} />
    </SafeAreaView>
  );
}

function buildWeeks(cursor: Date): (Date | null)[][] {
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDow = (new Date(year, month, 1).getDay() + 6) % 7;
  const cells: (Date | null)[] = Array(firstDow).fill(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (Date | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}
