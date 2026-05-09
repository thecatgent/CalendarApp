import React, { useState } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { Sheet } from './Sheet';
import { Field, ChipSelect } from './Field';
import { useStore, dateKey } from '../store';
import { categories, CategoryKey, useStyles, radius, spacing } from '../theme';
import { useT, categoryLabel } from '../i18n';
import { useLang } from '../settings';

const ICONS = ['🧘', '📖', '🏃', '💧', '😴', '🥗', '✍️', '🎵'];

export function AddTaskSheet({ visible, onClose, date }: { visible: boolean; onClose: () => void; date?: string }) {
  const t = useT();
  const [title, setTitle] = useState('');
  const addTask = useStore((s) => s.addTask);

  const submit = () => {
    addTask(title.trim(), date || dateKey(new Date()));
    setTitle('');
    onClose();
  };

  return (
    <Sheet
      visible={visible}
      onClose={() => { setTitle(''); onClose(); }}
      title={t('newTask')}
      onSubmit={submit}
      submitDisabled={!title.trim()}
      submitLabel={t('add')}
    >
      <Field label={t('whatToDo')} value={title} onChangeText={setTitle} placeholder={t('taskName')} autoFocus />
    </Sheet>
  );
}

export function AddEventSheet({ visible, onClose, date }: { visible: boolean; onClose: () => void; date?: string }) {
  const t = useT();
  const lang = useLang();
  const [title, setTitle] = useState('');
  const [start, setStart] = useState('10:00');
  const [end, setEnd] = useState('11:00');
  const [location, setLocation] = useState('');
  const [cat, setCat] = useState<CategoryKey>('work');
  const addEvent = useStore((s) => s.addEvent);

  const submit = () => {
    addEvent({
      title: title.trim(), start, end,
      location: location.trim() || undefined,
      category: cat, date: date || dateKey(new Date()),
    });
    setTitle(''); setLocation(''); onClose();
  };

  const valid = title.trim() && /^\d{1,2}:\d{2}$/.test(start) && /^\d{1,2}:\d{2}$/.test(end);

  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title={t('newEvent')}
      onSubmit={submit}
      submitDisabled={!valid}
      submitLabel={t('add')}
    >
      <Field label={t('eventTitle')} value={title} onChangeText={setTitle} autoFocus />
      <Field label={t('evStart')} value={start} onChangeText={setStart} />
      <Field label={t('evEnd')} value={end} onChangeText={setEnd} />
      <Field label={t('evLocation')} value={location} onChangeText={setLocation} />
      <ChipSelect<CategoryKey>
        label={t('category')}
        value={cat}
        options={Object.keys(categories) as CategoryKey[]}
        onChange={setCat}
        renderLabel={(v) => categoryLabel(v, lang)}
        colorOf={(v) => categories[v].color}
      />
    </Sheet>
  );
}

export function AddHabitSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const t = useT();
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('🧘');
  const addHabit = useStore((s) => s.addHabit);

  const submit = () => {
    addHabit(name.trim(), icon);
    setName(''); setIcon('🧘'); onClose();
  };

  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title={t('newHabit')}
      onSubmit={submit}
      submitDisabled={!name.trim()}
      submitLabel={t('add')}
    >
      <Field label={t('eventTitle')} value={name} onChangeText={setName} autoFocus />
      <ChipSelect<string> label={t('icon')} value={icon} options={ICONS} onChange={setIcon} />
    </Sheet>
  );
}

export function AddGoalSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const t = useT();
  const [title, setTitle] = useState('');
  const [deadline, setDeadline] = useState('');
  const addGoal = useStore((s) => s.addGoal);

  const submit = () => {
    addGoal(title.trim(), deadline.trim() || '—');
    setTitle(''); setDeadline(''); onClose();
  };

  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title={t('newGoal')}
      onSubmit={submit}
      submitDisabled={!title.trim()}
      submitLabel={t('add')}
    >
      <Field label={t('dream')} value={title} onChangeText={setTitle} autoFocus />
      <Field label={t('deadline')} value={deadline} onChangeText={setDeadline} />
    </Sheet>
  );
}

export function AddPickerSheet({
  visible, onClose, onPick,
}: {
  visible: boolean; onClose: () => void; onPick: (kind: 'task' | 'event') => void;
}) {
  const t = useT();
  return (
    <Sheet visible={visible} onClose={onClose} title={t('whatToAdd')}>
      <PickerRow icon="✓" title={t('pickTask')} desc={t('pickTaskDesc')} onPress={() => onPick('task')} />
      <PickerRow icon="🗓" title={t('pickEvent')} desc={t('pickEventDesc')} onPress={() => onPick('event')} />
    </Sheet>
  );
}

function PickerRow({ icon, title, desc, onPress }: { icon: string; title: string; desc: string; onPress: () => void }) {
  const styles = useStyles((c) => ({
    row: {
      flexDirection: 'row' as const, alignItems: 'center' as const, gap: spacing.md,
      backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md,
    },
    icon: { fontSize: 28, width: 36, textAlign: 'center' as const },
    title: { color: c.text, fontWeight: '700' as const, fontSize: 16 },
    desc: { color: c.textMuted, fontSize: 13, marginTop: 2 },
  }));
  return (
    <TouchableOpacity onPress={onPress} style={styles.row}>
      <Text style={styles.icon}>{icon}</Text>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{desc}</Text>
      </View>
    </TouchableOpacity>
  );
}
