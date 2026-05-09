import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useStyles, radius, spacing } from '../../theme';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useStore } from '../../store';
import { Sheet } from '../../components/Sheet';
import { Field, ChipSelect } from '../../components/Field';
import { useT } from '../../i18n';

const ICONS = ['🌟', '🏔', '🏠', '✈️', '📚', '💼', '🚀', '❤️', '🎓', '💪', '🎨', '🌊'];

export function VisionScreen({ navigation }: any) {
  const colors = useColors();
  const t = useT();
  const items = useStore((s) => s.vision);
  const add = useStore((s) => s.addVision);
  const remove = useStore((s) => s.removeVision);

  const [open, setOpen] = useState(false);
  const [emoji, setEmoji] = useState('🌟');
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');

  const submit = () => {
    add({ emoji, title: title.trim(), note: note.trim() });
    setEmoji('🌟'); setTitle(''); setNote(''); setOpen(false);
  };

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    addBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: c.lime, alignItems: 'center' as const, justifyContent: 'center' as const },
    grid: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, paddingHorizontal: spacing.md, gap: spacing.sm },
    card: { width: '48.5%' as const, minHeight: 140, backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, gap: 4 },
    emoji: { fontSize: 40 },
    title: { color: c.text, fontSize: 15, fontWeight: '700' as const, marginTop: 4 },
    note: { color: c.textMuted, fontSize: 11, marginTop: 4, lineHeight: 14 },
    empty: { alignItems: 'center' as const, padding: spacing.xl, gap: spacing.md },
    emptyEmoji: { fontSize: 48 },
    emptyText: { color: c.textMuted },
  }));

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <ScreenHeader
          title={t('vision')}
          subtitle={t('visionSub')}
          onBack={() => navigation.goBack()}
          right={
            <TouchableOpacity style={styles.addBtn} onPress={() => setOpen(true)}>
              <Ionicons name="add" size={22} color={colors.textOnAccent} />
            </TouchableOpacity>
          }
        />

        <View style={styles.grid}>
          {items.map((v) => (
            <TouchableOpacity
              key={v.id}
              style={styles.card}
              onLongPress={() =>
                Alert.alert(t('deleteQ'), v.title, [
                  { text: t('cancel'), style: 'cancel' },
                  { text: t('delete'), style: 'destructive', onPress: () => remove(v.id) },
                ])
              }
            >
              <Text style={styles.emoji}>{v.emoji}</Text>
              <Text style={styles.title}>{v.title}</Text>
              {!!v.note && <Text style={styles.note}>{v.note}</Text>}
            </TouchableOpacity>
          ))}
        </View>

        {items.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🌠</Text>
            <Text style={styles.emptyText}>{t('dreamFirst')}</Text>
          </View>
        )}
      </ScrollView>

      <Sheet visible={open} onClose={() => setOpen(false)} title={t('newDream')} onSubmit={submit} submitDisabled={!title.trim()}>
        <ChipSelect<string> label={t('icon')} value={emoji} options={ICONS} onChange={setEmoji} />
        <Field label={t('dream')} value={title} onChangeText={setTitle} placeholder={t('dreamPh')} autoFocus />
        <Field label={t('comment')} value={note} onChangeText={setNote} placeholder={t('commentPh')} multiline />
      </Sheet>
    </SafeAreaView>
  );
}
