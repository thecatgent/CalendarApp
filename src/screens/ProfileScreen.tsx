import React from 'react';
import { View, Text, ScrollView, Switch, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useStyles, radius, spacing, font, type ThemeKey } from '../theme';
import { useStore, computeStreak } from '../store';
import { useSettings, type Lang } from '../settings';
import { useT } from '../i18n';
import AsyncStorage from '@react-native-async-storage/async-storage';

const THEMES: { key: ThemeKey; emoji: string }[] = [
  { key: 'dark', emoji: '🌙' },
  { key: 'light', emoji: '☀️' },
  { key: 'autumn', emoji: '🍂' },
  { key: 'ocean', emoji: '🌊' },
  { key: 'rose', emoji: '🌸' },
];

export function ProfileScreen({ navigation }: any) {
  const colors = useColors();
  const t = useT();
  const lang = useSettings((s) => s.lang);
  const setLang = useSettings((s) => s.setLang);
  const theme = useSettings((s) => s.theme);
  const setTheme = useSettings((s) => s.setTheme);
  const notif = useSettings((s) => s.notifications);
  const setNotif = useSettings((s) => s.setNotifications);
  const animations = useSettings((s) => s.animations);
  const setAnimations = useSettings((s) => s.setAnimations);

  const tasks = useStore((s) => s.tasks);
  const habits = useStore((s) => s.habits);
  const goals = useStore((s) => s.goals);

  const completed = tasks.filter((x) => x.done).length;
  const xp = completed * 5 + goals.reduce((acc, g) => acc + Math.round(g.progress * 50), 0);
  const level = 1 + Math.floor(xp / 100);
  const maxStreak = habits.reduce((m, h) => Math.max(m, computeStreak(h.history)), 0);

  const themeLabel = (k: ThemeKey) => {
    const map: Record<ThemeKey, ReturnType<typeof t>> = {
      dark: t('themeDark'), light: t('themeLight'), autumn: t('themeAutumn'),
      ocean: t('themeOcean'), rose: t('themeRose'),
    };
    return map[k];
  };

  const reset = () =>
    Alert.alert(t('resetQ'), t('resetDesc'), [
      { text: t('cancel'), style: 'cancel' },
      {
        text: t('reset'), style: 'destructive',
        onPress: async () => {
          await AsyncStorage.removeItem('smart-schedule');
          navigation.replace('Onboarding');
        },
      },
    ]);

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    header: { alignItems: 'center' as const, padding: spacing.lg },
    avatar: {
      width: 88, height: 88, borderRadius: 44,
      backgroundColor: c.lavender,
      alignItems: 'center' as const, justifyContent: 'center' as const, marginBottom: spacing.md,
    },
    avatarText: { color: c.textOnAccent, fontSize: 36, fontWeight: '800' as const },
    name: { color: c.text, fontSize: 22, fontWeight: '700' as const },
    email: { color: c.textMuted, marginTop: 4 },
    stats: {
      flexDirection: 'row' as const, backgroundColor: c.card,
      borderRadius: radius.lg, padding: spacing.md,
      marginTop: spacing.md, gap: spacing.lg,
      width: '100%' as const, justifyContent: 'space-around' as const,
    },
    stat: { alignItems: 'center' as const, minWidth: 60 },
    statValue: { color: c.text, fontSize: 22, fontWeight: '800' as const },
    statValueAccent: { color: c.lime },
    statLabel: { color: c.textMuted, fontSize: 11, marginTop: 2 },
    section: { paddingHorizontal: spacing.md, marginTop: spacing.lg },
    sectionTitle: {
      ...font.h2, color: c.text, marginBottom: spacing.sm,
      paddingHorizontal: spacing.xs,
    },
    sectionCard: { backgroundColor: c.card, borderRadius: radius.lg, overflow: 'hidden' as const },
    chipsRow: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: 8, padding: spacing.md },
    chip: {
      flexDirection: 'row' as const, alignItems: 'center' as const, gap: 6,
      paddingHorizontal: spacing.md, paddingVertical: 8,
      borderRadius: radius.pill, backgroundColor: c.bgElevated,
    },
    chipActive: { backgroundColor: c.lime },
    chipText: { color: c.text, fontSize: 13, fontWeight: '500' as const },
    chipTextActive: { color: c.textOnAccent, fontWeight: '700' as const },
    row: {
      flexDirection: 'row' as const, alignItems: 'center' as const, gap: spacing.md,
      paddingHorizontal: spacing.md, paddingVertical: 14,
    },
    rowBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: c.border },
    rowLabel: { color: c.text, fontSize: 15 },
    muted: { color: c.textMuted, fontSize: 13 },
    lime: { color: c.lime, fontSize: 13, fontWeight: '600' as const },
    danger: { color: c.danger, fontSize: 13, fontWeight: '600' as const },
  }));

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>А</Text>
          </View>
          <Text style={styles.name}>Alex</Text>
          <Text style={styles.email}>alex@example.com</Text>

          <View style={styles.stats}>
            <Stat styles={styles} label={t('level')} value={String(level)} />
            <Stat styles={styles} label={t('xp')} value={String(xp)} accent />
            <Stat styles={styles} label={t('streak')} value={`${maxStreak}🔥`} />
          </View>
          <View style={styles.stats}>
            <Stat styles={styles} label={t('tasks')} value={String(completed)} />
            <Stat styles={styles} label={t('habitsLabel')} value={String(habits.length)} />
            <Stat styles={styles} label={t('goalsLabel')} value={String(goals.length)} />
          </View>
        </View>

        <Section styles={styles} title={t('language')}>
          <View style={styles.chipsRow}>
            {(['ru', 'en'] as Lang[]).map((l) => (
              <TouchableOpacity
                key={l}
                style={[styles.chip, lang === l && styles.chipActive]}
                onPress={() => setLang(l)}
              >
                <Text style={[styles.chipText, lang === l && styles.chipTextActive]}>
                  {l === 'ru' ? '🇷🇺 ' + t('russian') : '🇬🇧 ' + t('english')}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Section>

        <Section styles={styles} title={t('themes')}>
          <View style={styles.chipsRow}>
            {THEMES.map((th) => (
              <TouchableOpacity
                key={th.key}
                style={[styles.chip, theme === th.key && styles.chipActive]}
                onPress={() => setTheme(th.key)}
              >
                <Text style={[styles.chipText, theme === th.key && styles.chipTextActive]}>
                  {th.emoji} {themeLabel(th.key)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Section>

        <Section styles={styles} title={t('settings')}>
          <Row styles={styles} colors={colors} icon="notifications" label={t('notifications')}
            right={<Switch value={notif} onValueChange={setNotif} thumbColor={colors.text} trackColor={{ true: colors.lime, false: colors.border }} />} />
          <Row styles={styles} colors={colors} icon="sparkles" label={t('animations')}
            right={<Switch value={animations} onValueChange={setAnimations} thumbColor={colors.text} trackColor={{ true: colors.lime, false: colors.border }} />} last />
        </Section>

        <Section styles={styles} title={t('integrations')}>
          <Row styles={styles} colors={colors} icon="logo-google" label={t('integrationGoogle')}
            right={<Text style={styles.muted}>{t('connect')}</Text>}
            onPress={() => Alert.alert(t('integrationGoogle'), 'OAuth-подключение появится в следующей версии (требует client ID + EAS-build).')} />
          <Row styles={styles} colors={colors} icon="logo-apple" label={t('integrationApple')}
            right={<Text style={styles.muted}>{t('connect')}</Text>}
            onPress={() => Alert.alert(t('integrationApple'), 'EventKit в следующей версии.')} />
          <Row styles={styles} colors={colors} icon="mic" label={t('integrationSiri')}
            right={<Text style={styles.muted}>{t('configure')}</Text>}
            onPress={() => Alert.alert(t('integrationSiri'), 'Настраивается через системные настройки iOS.')} />
          <Row styles={styles} colors={colors} icon="fitness" label={t('integrationFitness')}
            right={<Text style={styles.muted}>HealthKit / Fit</Text>}
            onPress={() => Alert.alert(t('integrationFitness'), 'HealthKit / Google Fit в следующей версии.')} />
          <Row styles={styles} colors={colors} icon="document-text" label={t('integrationNotes')}
            right={<Text style={styles.muted}>{t('connect')}</Text>}
            onPress={() => Alert.alert(t('integrationNotes'), 'Notion / Evernote API в следующей версии.')} last />
        </Section>

        <Section styles={styles} title={t('account')}>
          <Row styles={styles} colors={colors} icon="diamond" label={t('pro')} right={<Text style={styles.lime}>{t('proGoto')}</Text>} />
          <Row styles={styles} colors={colors} icon="trash" label={t('resetData')} onPress={reset} right={<Text style={styles.danger}>{t('reset')}</Text>} />
          <Row styles={styles} colors={colors} icon="log-out" label={t('logout')} onPress={() => navigation.replace('Onboarding')} last />
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

function Stat({ styles, label, value, accent }: { styles: any; label: string; value: string; accent?: boolean }) {
  return (
    <View style={styles.stat}>
      <Text style={[styles.statValue, accent && styles.statValueAccent]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function Section({ styles, title, children }: { styles: any; title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionCard}>{children}</View>
    </View>
  );
}

function Row({
  styles, colors, icon, label, right, onPress, last,
}: {
  styles: any; colors: any; icon: any; label: string;
  right?: React.ReactNode; onPress?: () => void; last?: boolean;
}) {
  return (
    <TouchableOpacity style={[styles.row, !last && styles.rowBorder]} onPress={onPress} disabled={!onPress}>
      <Ionicons name={icon} size={20} color={colors.text} />
      <Text style={styles.rowLabel}>{label}</Text>
      <View style={{ marginLeft: 'auto' }}>{right}</View>
    </TouchableOpacity>
  );
}
