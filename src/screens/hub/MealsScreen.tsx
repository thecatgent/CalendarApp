import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useStyles, radius, spacing, font } from '../../theme';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useStore, dateKey, Meal } from '../../store';
import { Sheet } from '../../components/Sheet';
import { Field, ChipSelect } from '../../components/Field';
import { useT } from '../../i18n';

export function MealsScreen({ navigation }: any) {
  const colors = useColors();
  const t = useT();
  const meals = useStore((s) => s.meals);
  const groceries = useStore((s) => s.groceries);
  const addMeal = useStore((s) => s.addMeal);
  const removeMeal = useStore((s) => s.removeMeal);
  const addGrocery = useStore((s) => s.addGrocery);
  const toggleGrocery = useStore((s) => s.toggleGrocery);
  const removeGrocery = useStore((s) => s.removeGrocery);

  const today = dateKey(new Date());
  const todayMeals = meals.filter((m) => m.date === today);

  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<Meal['type']>('breakfast');
  const [grocery, setGrocery] = useState('');

  const TYPES: { key: Meal['type']; label: string; emoji: string }[] = [
    { key: 'breakfast', label: t('breakfast'), emoji: '🌅' },
    { key: 'lunch', label: t('lunch'), emoji: '☀️' },
    { key: 'dinner', label: t('dinner'), emoji: '🌙' },
    { key: 'snack', label: t('snack'), emoji: '🍎' },
  ];

  const submit = () => {
    addMeal({ date: today, title: title.trim(), type });
    setTitle(''); setOpen(false);
  };

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    card: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, margin: spacing.md, marginBottom: 0 },
    head: { flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'center' as const, marginBottom: spacing.md },
    sectionTitle: { ...font.h2, color: c.text },
    addBtn: { width: 30, height: 30, borderRadius: 15, backgroundColor: c.lime, alignItems: 'center' as const, justifyContent: 'center' as const },
    mealBlock: { marginBottom: spacing.sm },
    mealType: { color: c.textMuted, fontSize: 13, marginBottom: 4 },
    empty: { color: c.textMuted, fontSize: 12, fontStyle: 'italic' as const, paddingLeft: 4 },
    mealRow: {
      flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'center' as const,
      backgroundColor: c.bgElevated, borderRadius: radius.md, padding: 10, marginBottom: 4,
    },
    mealTitle: { color: c.text, fontSize: 14 },
    composer: { flexDirection: 'row' as const, gap: 8, marginBottom: spacing.sm },
    composerInput: {
      flex: 1, backgroundColor: c.bgElevated, borderRadius: radius.md,
      paddingHorizontal: spacing.md, paddingVertical: 10, color: c.text, fontSize: 14,
    },
    send: { width: 40, height: 40, borderRadius: 20, backgroundColor: c.lime, alignItems: 'center' as const, justifyContent: 'center' as const },
    gRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 10, paddingVertical: 8 },
    cbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: c.border, alignItems: 'center' as const, justifyContent: 'center' as const },
    cboxOn: { backgroundColor: c.lime, borderColor: c.lime },
    gText: { color: c.text, fontSize: 14, flex: 1 },
    gDone: { color: c.textMuted, textDecorationLine: 'line-through' as const },
  }));

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <ScreenHeader title={t('meals')} subtitle={t('mealsSub')} onBack={() => navigation.goBack()} />

        <View style={styles.card}>
          <View style={styles.head}>
            <Text style={styles.sectionTitle}>{t('mealsList')}</Text>
            <TouchableOpacity style={styles.addBtn} onPress={() => setOpen(true)}>
              <Ionicons name="add" size={18} color={colors.textOnAccent} />
            </TouchableOpacity>
          </View>
          {TYPES.map((tp) => {
            const list = todayMeals.filter((m) => m.type === tp.key);
            return (
              <View key={tp.key} style={styles.mealBlock}>
                <Text style={styles.mealType}>{tp.emoji} {tp.label}</Text>
                {list.length === 0 ? (
                  <Text style={styles.empty}>—</Text>
                ) : (
                  list.map((m) => (
                    <View key={m.id} style={styles.mealRow}>
                      <Text style={styles.mealTitle}>{m.title}</Text>
                      <TouchableOpacity onPress={() => removeMeal(m.id)}>
                        <Ionicons name="close" size={14} color={colors.textMuted} />
                      </TouchableOpacity>
                    </View>
                  ))
                )}
              </View>
            );
          })}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t('grocery')}</Text>
          <View style={styles.composer}>
            <TextInput
              value={grocery}
              onChangeText={setGrocery}
              placeholder={t('addProduct')}
              placeholderTextColor={colors.textMuted}
              style={styles.composerInput}
              onSubmitEditing={() => { if (grocery.trim()) { addGrocery(grocery.trim()); setGrocery(''); } }}
            />
            <TouchableOpacity
              style={styles.send}
              disabled={!grocery.trim()}
              onPress={() => { if (grocery.trim()) { addGrocery(grocery.trim()); setGrocery(''); } }}
            >
              <Ionicons name="add" size={20} color={colors.textOnAccent} />
            </TouchableOpacity>
          </View>
          {groceries.map((g) => (
            <TouchableOpacity key={g.id} style={styles.gRow} onPress={() => toggleGrocery(g.id)} onLongPress={() => removeGrocery(g.id)}>
              <View style={[styles.cbox, g.done && styles.cboxOn]}>
                {g.done && <Ionicons name="checkmark" size={14} color={colors.textOnAccent} />}
              </View>
              <Text style={[styles.gText, g.done && styles.gDone]}>{g.text}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <Sheet visible={open} onClose={() => setOpen(false)} title={t('addMeal')} onSubmit={submit} submitDisabled={!title.trim()}>
        <Field label={t('whatMeal')} value={title} onChangeText={setTitle} autoFocus />
        <ChipSelect<Meal['type']>
          label={t('mealType')}
          value={type}
          options={TYPES.map((tp) => tp.key)}
          onChange={setType}
          renderLabel={(v) => TYPES.find((tp) => tp.key === v)!.label}
        />
      </Sheet>
    </SafeAreaView>
  );
}
