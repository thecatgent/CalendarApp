import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useStyles, radius, spacing, font, categories } from '../../theme';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useStore, dateKey } from '../../store';
import { Sheet } from '../../components/Sheet';
import { Field, ChipSelect } from '../../components/Field';
import { useT, categoryLabel } from '../../i18n';
import { useLang } from '../../settings';

export function TemplatesScreen({ navigation }: any) {
  const colors = useColors();
  const t = useT();
  const lang = useLang();
  const templates = useStore((s) => s.templates);
  const apply = useStore((s) => s.applyTemplate);
  const remove = useStore((s) => s.removeTemplate);
  const events = useStore((s) => s.events);
  const save = useStore((s) => s.saveTemplate);

  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('📌');

  const submitFromToday = () => {
    const today = dateKey(new Date());
    const todayEvents = events.filter((e) => e.date === today)
      .map(({ title, start, end, category, location }) => ({ title, start, end, category, location }));
    if (!name.trim() || todayEvents.length === 0) {
      Alert.alert(lang === 'ru' ? 'Нечего сохранять' : 'Nothing to save', t('templateHint'));
      return;
    }
    save(name.trim(), emoji, todayEvents);
    setName(''); setEmoji('📌'); setOpen(false);
  };

  const onApply = (id: string, label: string) =>
    Alert.alert(lang === 'ru' ? 'Применить шаблон?' : 'Apply template?', label, [
      { text: t('cancel'), style: 'cancel' },
      { text: t('apply'), onPress: () => apply(id, dateKey(new Date())) },
    ]);

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    addBtn: {
      width: 36, height: 36, borderRadius: 18, backgroundColor: c.lime,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    card: {
      backgroundColor: c.card, borderRadius: radius.lg,
      padding: spacing.md, marginHorizontal: spacing.md, marginBottom: spacing.sm,
    },
    head: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: spacing.md },
    emoji: { fontSize: 32 },
    name: { color: c.text, fontSize: 16, fontWeight: '700' as const },
    count: { color: c.textMuted, fontSize: 12, marginTop: 2 },
    applyBtn: { paddingHorizontal: 14, paddingVertical: 8, backgroundColor: c.lime, borderRadius: radius.pill },
    applyText: { color: c.textOnAccent, fontWeight: '700' as const, fontSize: 12 },
    eventRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 8 },
    time: { color: c.textMuted, fontSize: 12, width: 80 },
    dot: { width: 6, height: 6, borderRadius: 3 },
    title: { color: c.text, fontSize: 13, flex: 1 },
    deleteRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 4, marginTop: 10, alignSelf: 'flex-end' as const },
    delete: { color: c.danger, fontSize: 12 },
    hint: { color: c.textMuted, fontSize: 12 },
  }));

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <ScreenHeader
          title={t('templates')}
          subtitle={t('templatesSub')}
          onBack={() => navigation.goBack()}
          right={
            <TouchableOpacity style={styles.addBtn} onPress={() => setOpen(true)}>
              <Ionicons name="add" size={22} color={colors.textOnAccent} />
            </TouchableOpacity>
          }
        />

        {templates.map((tpl) => (
          <View key={tpl.id} style={styles.card}>
            <View style={styles.head}>
              <Text style={styles.emoji}>{tpl.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{tpl.name}</Text>
                <Text style={styles.count}>{tpl.events.length} {t('events').toLowerCase()}</Text>
              </View>
              <TouchableOpacity onPress={() => onApply(tpl.id, tpl.name)} style={styles.applyBtn}>
                <Text style={styles.applyText}>{t('apply')}</Text>
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: spacing.sm, gap: 6 }}>
              {tpl.events.map((e, i) => {
                const cat = categories[e.category];
                return (
                  <View key={i} style={styles.eventRow}>
                    <Text style={styles.time}>{e.start}–{e.end}</Text>
                    <View style={[styles.dot, { backgroundColor: cat.color }]} />
                    <Text style={styles.title}>{e.title}</Text>
                  </View>
                );
              })}
            </View>
            <TouchableOpacity onPress={() => remove(tpl.id)} style={styles.deleteRow}>
              <Ionicons name="trash-outline" size={14} color={colors.danger} />
              <Text style={styles.delete}>{t('delete')}</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      <Sheet
        visible={open}
        onClose={() => setOpen(false)}
        title={t('saveAsTemplate')}
        onSubmit={submitFromToday}
        submitLabel={t('saveFromToday')}
        submitDisabled={!name.trim()}
      >
        <Field label={t('eventTitle')} value={name} onChangeText={setName} placeholder={t('templateNamePh')} autoFocus />
        <ChipSelect<string> label={t('icon')} value={emoji} options={['📌', '💼', '🎓', '🏃', '🧘', '🌅', '🌙']} onChange={setEmoji} />
        <Text style={styles.hint}>{t('templateHint')}</Text>
      </Sheet>
    </SafeAreaView>
  );
}
