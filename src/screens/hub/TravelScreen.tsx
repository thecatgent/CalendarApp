import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useStyles, radius, spacing } from '../../theme';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useStore } from '../../store';
import { Sheet } from '../../components/Sheet';
import { Field } from '../../components/Field';
import { useT } from '../../i18n';

export function TravelScreen({ navigation }: any) {
  const colors = useColors();
  const t = useT();
  const trips = useStore((s) => s.trips);
  const addTrip = useStore((s) => s.addTrip);
  const removeTrip = useStore((s) => s.removeTrip);
  const togglePack = useStore((s) => s.togglePacking);
  const addPack = useStore((s) => s.addPacking);

  const [open, setOpen] = useState(false);
  const [destination, setDestination] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [notes, setNotes] = useState('');

  const submit = () => {
    addTrip({ destination: destination.trim(), start, end, notes: notes.trim() });
    setDestination(''); setStart(''); setEnd(''); setNotes(''); setOpen(false);
  };

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    addBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: c.lime, alignItems: 'center' as const, justifyContent: 'center' as const },
    empty: { alignItems: 'center' as const, padding: spacing.xl, gap: spacing.md },
    emptyEmoji: { fontSize: 48 },
    emptyText: { color: c.textMuted },
    card: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, marginHorizontal: spacing.md, marginBottom: spacing.sm },
    head: { flexDirection: 'row' as const, justifyContent: 'space-between' as const, marginBottom: spacing.sm },
    dest: { color: c.text, fontSize: 18, fontWeight: '700' as const },
    dates: { color: c.textMuted, fontSize: 13, marginTop: 4 },
    notes: { color: c.text, fontSize: 13, lineHeight: 18, marginBottom: spacing.sm, fontStyle: 'italic' as const },
    packTitle: { color: c.lime, fontSize: 13, fontWeight: '700' as const, marginTop: spacing.sm, marginBottom: 6 },
    packRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 10, paddingVertical: 6 },
    cbox: { width: 20, height: 20, borderRadius: 6, borderWidth: 2, borderColor: c.border, alignItems: 'center' as const, justifyContent: 'center' as const },
    cboxOn: { backgroundColor: c.lime, borderColor: c.lime },
    packText: { color: c.text, fontSize: 14, flex: 1 },
    packDone: { color: c.textMuted, textDecorationLine: 'line-through' as const },
    packComposer: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 8, marginTop: 6 },
    packInput: {
      flex: 1, backgroundColor: c.bgElevated, borderRadius: radius.md,
      paddingHorizontal: spacing.md, paddingVertical: 8, color: c.text, fontSize: 13,
    },
  }));

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <ScreenHeader
          title={t('travel')}
          subtitle={t('travelSub')}
          onBack={() => navigation.goBack()}
          right={
            <TouchableOpacity style={styles.addBtn} onPress={() => setOpen(true)}>
              <Ionicons name="add" size={22} color={colors.textOnAccent} />
            </TouchableOpacity>
          }
        />

        {trips.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>✈️</Text>
            <Text style={styles.emptyText}>{t('noTrips')}</Text>
          </View>
        )}

        {trips.map((tr) => (
          <View key={tr.id} style={styles.card}>
            <View style={styles.head}>
              <View style={{ flex: 1 }}>
                <Text style={styles.dest}>📍 {tr.destination}</Text>
                <Text style={styles.dates}>{tr.start} → {tr.end}</Text>
              </View>
              <TouchableOpacity
                onPress={() =>
                  Alert.alert(t('deleteQ'), tr.destination, [
                    { text: t('cancel'), style: 'cancel' },
                    { text: t('delete'), style: 'destructive', onPress: () => removeTrip(tr.id) },
                  ])
                }
              >
                <Ionicons name="trash-outline" size={18} color={colors.danger} />
              </TouchableOpacity>
            </View>
            {!!tr.notes && <Text style={styles.notes}>{tr.notes}</Text>}

            <Text style={styles.packTitle}>{t('packing')}</Text>
            {tr.packing.map((p) => (
              <TouchableOpacity key={p.id} style={styles.packRow} onPress={() => togglePack(tr.id, p.id)}>
                <View style={[styles.cbox, p.done && styles.cboxOn]}>
                  {p.done && <Ionicons name="checkmark" size={14} color={colors.textOnAccent} />}
                </View>
                <Text style={[styles.packText, p.done && styles.packDone]}>{p.text}</Text>
              </TouchableOpacity>
            ))}
            <PackInput onAdd={(v) => addPack(tr.id, v)} />
          </View>
        ))}
      </ScrollView>

      <Sheet
        visible={open}
        onClose={() => setOpen(false)}
        title={t('newTrip')}
        onSubmit={submit}
        submitDisabled={!destination.trim() || !start || !end}
      >
        <Field label={t('whereTo')} value={destination} onChangeText={setDestination} autoFocus />
        <Field label={t('dateFrom')} value={start} onChangeText={setStart} placeholder="2026-06-12" />
        <Field label={t('dateTo')} value={end} onChangeText={setEnd} placeholder="2026-06-19" />
        <Field label={t('notes')} value={notes} onChangeText={setNotes} multiline />
      </Sheet>
    </SafeAreaView>
  );
}

function PackInput({ onAdd }: { onAdd: (v: string) => void }) {
  const colors = useColors();
  const t = useT();
  const [text, setText] = useState('');
  const styles = useStyles((c) => ({
    packComposer: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 8, marginTop: 6 },
    packInput: {
      flex: 1, backgroundColor: c.bgElevated, borderRadius: radius.md,
      paddingHorizontal: spacing.md, paddingVertical: 8, color: c.text, fontSize: 13,
    },
  }));
  return (
    <View style={styles.packComposer}>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder={t('addItem')}
        placeholderTextColor={colors.textMuted}
        style={styles.packInput}
        onSubmitEditing={() => { if (text.trim()) { onAdd(text.trim()); setText(''); } }}
      />
      <TouchableOpacity disabled={!text.trim()} onPress={() => { if (text.trim()) { onAdd(text.trim()); setText(''); } }}>
        <Ionicons name="add-circle" size={28} color={text.trim() ? colors.lime : colors.textMuted} />
      </TouchableOpacity>
    </View>
  );
}
