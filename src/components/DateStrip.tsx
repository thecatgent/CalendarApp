import React, { useMemo } from 'react';
import { ScrollView, Text, TouchableOpacity } from 'react-native';
import { useStyles, radius, spacing } from '../theme';
import { useLang } from '../settings';
import { dateKey } from '../store';

const WD = {
  ru: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
};

export function DateStrip({ selected, onSelect }: { selected: string; onSelect: (k: string) => void }) {
  const lang = useLang();
  const today = new Date();
  const days = useMemo(() => {
    const arr: Date[] = [];
    for (let i = -3; i <= 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      arr.push(d);
    }
    return arr;
  }, []);

  const styles = useStyles((c) => ({
    chip: {
      width: 56, height: 80, borderRadius: radius.md, backgroundColor: c.card,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    chipActive: { backgroundColor: c.lime },
    weekday: { color: c.textMuted, fontSize: 12, marginBottom: 4 },
    day: { color: c.text, fontSize: 22, fontWeight: '700' as const },
    textActive: { color: c.textOnAccent },
  }));

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: spacing.md, gap: spacing.sm }}
    >
      {days.map((d) => {
        const k = dateKey(d);
        const isSelected = k === selected;
        return (
          <TouchableOpacity
            key={k}
            onPress={() => onSelect(k)}
            style={[styles.chip, isSelected && styles.chipActive]}
          >
            <Text style={[styles.weekday, isSelected && styles.textActive]}>
              {WD[lang][d.getDay()]}
            </Text>
            <Text style={[styles.day, isSelected && styles.textActive]}>{d.getDate()}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
