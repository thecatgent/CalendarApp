import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Animated, Easing } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStyles, radius, spacing, font } from '../../theme';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useStore } from '../../store';
import { useT } from '../../i18n';
import { useLang } from '../../settings';

export function MindfulnessScreen({ navigation }: any) {
  const t = useT();
  const lang = useLang();
  const [active, setActive] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(0);
  const [phase, setPhase] = useState<'in' | 'hold' | 'out'>('in');
  const scale = useRef(new Animated.Value(0.6)).current;
  const log = useStore((s) => s.logMeditation);
  const meditation = useStore((s) => s.meditation);

  const totalMin = meditation.reduce((a, b) => a + b.minutes, 0);
  const SOUNDS = lang === 'ru'
    ? ['🌧 Дождь', '🌊 Море', '🔥 Камин', '🌲 Лес', '🤍 Белый шум']
    : ['🌧 Rain', '🌊 Sea', '🔥 Fire', '🌲 Forest', '🤍 White noise'];

  const SESSIONS = [
    { id: '1m', minutes: 1, title: t('breakLabel'), emoji: '🌿', desc: lang === 'ru' ? 'Короткая пауза' : 'Short break' },
    { id: '3m', minutes: 3, title: t('shortBreath'), emoji: '🌬', desc: lang === 'ru' ? 'Снижает тревогу' : 'Reduces anxiety' },
    { id: '5m', minutes: 5, title: t('relax'), emoji: '🧘', desc: lang === 'ru' ? 'Сброс напряжения' : 'Release tension' },
    { id: '10m', minutes: 10, title: t('deepPractice'), emoji: '🌌', desc: lang === 'ru' ? 'Полный фокус' : 'Full focus' },
  ];

  useEffect(() => {
    if (active === null) return;
    if (remaining <= 0) {
      log(active);
      setActive(null);
      return;
    }
    const timer = setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => clearTimeout(timer);
  }, [active, remaining]);

  useEffect(() => {
    if (active === null) return;
    const cycle = () => {
      setPhase('in');
      Animated.timing(scale, { toValue: 1, duration: 4000, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }).start(() => {
        setPhase('hold');
        setTimeout(() => {
          setPhase('out');
          Animated.timing(scale, { toValue: 0.6, duration: 4000, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }).start(() => {
            if (active !== null) cycle();
          });
        }, 2000);
      });
    };
    cycle();
    return () => scale.stopAnimation();
  }, [active]);

  const start = (min: number) => {
    setActive(min);
    setRemaining(min * 60);
  };

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    session: { alignItems: 'center' as const, padding: spacing.xl, gap: spacing.lg },
    circle: { width: 240, height: 240, borderRadius: 120, backgroundColor: c.lavender, opacity: 0.5 },
    phase: { color: c.text, fontSize: 22, fontWeight: '700' as const },
    timer: { color: c.lime, fontSize: 48, fontWeight: '800' as const },
    stopBtn: { paddingHorizontal: spacing.lg, paddingVertical: 12, backgroundColor: c.card, borderRadius: radius.pill },
    stopText: { color: c.text, fontWeight: '600' as const },
    section: { ...font.h2, color: c.text, paddingHorizontal: spacing.lg, marginTop: spacing.lg, marginBottom: spacing.sm },
    card: {
      flexDirection: 'row' as const, alignItems: 'center' as const, gap: spacing.md,
      backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md,
    },
    cardEmoji: { fontSize: 32 },
    cardTitle: { color: c.text, fontSize: 15, fontWeight: '700' as const },
    cardDesc: { color: c.textMuted, fontSize: 12, marginTop: 2 },
    minBadge: { paddingHorizontal: 12, paddingVertical: 6, backgroundColor: c.lime, borderRadius: radius.pill },
    minText: { color: c.textOnAccent, fontWeight: '700' as const, fontSize: 12 },
    soundsRow: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: 8, paddingHorizontal: spacing.md },
    soundChip: { paddingHorizontal: 14, paddingVertical: 10, backgroundColor: c.card, borderRadius: radius.pill },
    soundText: { color: c.text, fontSize: 13 },
  }));

  const subtitle = lang === 'ru' ? `${totalMin} мин всего` : `${totalMin} min total`;

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <ScreenHeader title={t('mindfulness')} subtitle={subtitle} onBack={() => navigation.goBack()} />

        {active !== null ? (
          <View style={styles.session}>
            <Animated.View style={[styles.circle, { transform: [{ scale }] }]} />
            <Text style={styles.phase}>
              {phase === 'in' ? t('inhale') : phase === 'hold' ? t('hold') : t('exhale')}
            </Text>
            <Text style={styles.timer}>{fmt(remaining)}</Text>
            <TouchableOpacity style={styles.stopBtn} onPress={() => setActive(null)}>
              <Text style={styles.stopText}>{t('stop')}</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Text style={styles.section}>{t('sessions')}</Text>
            <View style={{ paddingHorizontal: spacing.md, gap: spacing.sm }}>
              {SESSIONS.map((s) => (
                <TouchableOpacity key={s.id} style={styles.card} onPress={() => start(s.minutes)}>
                  <Text style={styles.cardEmoji}>{s.emoji}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardTitle}>{s.title}</Text>
                    <Text style={styles.cardDesc}>{s.desc}</Text>
                  </View>
                  <View style={styles.minBadge}>
                    <Text style={styles.minText}>{s.minutes} {lang === 'ru' ? 'мин' : 'min'}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.section}>{t('soundscape')}</Text>
            <View style={styles.soundsRow}>
              {SOUNDS.map((s) => (
                <TouchableOpacity key={s} style={styles.soundChip}>
                  <Text style={styles.soundText}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
