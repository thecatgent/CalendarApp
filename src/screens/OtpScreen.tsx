import React, { useRef, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useStyles, radius, spacing, font } from '../theme';
import { useT } from '../i18n';

const LENGTH = 6;

export function OtpScreen({ navigation, route }: any) {
  const colors = useColors();
  const t = useT();
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(''));
  const [seconds, setSeconds] = useState(45);
  const refs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  const onChange = (val: string, idx: number) => {
    const v = val.replace(/[^0-9]/g, '').slice(-1);
    const next = [...digits];
    next[idx] = v;
    setDigits(next);
    if (v && idx < LENGTH - 1) refs.current[idx + 1]?.focus();
  };

  const onKey = (e: any, idx: number) => {
    if (e.nativeEvent.key === 'Backspace' && !digits[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
    }
  };

  const isComplete = digits.every((d) => d !== '');

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    back: {
      position: 'absolute' as const, top: 60, left: spacing.lg,
      width: 40, height: 40, borderRadius: 20, backgroundColor: c.card,
      alignItems: 'center' as const, justifyContent: 'center' as const, zIndex: 10,
    },
    glow: {
      position: 'absolute' as const,
      top: '20%' as const, left: '50%' as const,
      width: 480, height: 240, marginLeft: -240,
      backgroundColor: c.lavender, opacity: 0.15, borderRadius: 240,
    },
    content: { flex: 1, padding: spacing.lg, justifyContent: 'center' as const },
    icon: {
      width: 64, height: 64, borderRadius: 32, backgroundColor: c.card,
      alignItems: 'center' as const, justifyContent: 'center' as const,
      alignSelf: 'center' as const, marginBottom: spacing.lg,
    },
    title: { ...font.title, color: c.text, textAlign: 'center' as const, marginBottom: spacing.sm },
    subtitle: { color: c.textMuted, textAlign: 'center' as const, fontSize: 14, lineHeight: 20, marginBottom: spacing.xl },
    email: { color: c.text, fontWeight: '600' as const },
    row: {
      flexDirection: 'row' as const, justifyContent: 'space-between' as const,
      marginBottom: spacing.xl, paddingHorizontal: spacing.xs,
    },
    box: {
      width: 48, height: 56, borderRadius: radius.md,
      backgroundColor: c.card,
      borderWidth: 1, borderColor: c.border,
      textAlign: 'center' as const, fontSize: 22, fontWeight: '700' as const,
      color: c.text,
    },
    boxFilled: { borderColor: c.lime, backgroundColor: c.bgElevated },
    confirm: {
      height: 56, borderRadius: radius.pill, backgroundColor: c.lime,
      alignItems: 'center' as const, justifyContent: 'center' as const,
      marginBottom: spacing.md,
    },
    confirmText: { color: c.textOnAccent, fontWeight: '700' as const, fontSize: 16 },
    resend: { padding: spacing.sm, alignItems: 'center' as const },
    resendText: { color: c.lime, fontWeight: '600' as const, fontSize: 14 },
    resendDisabled: { color: c.textMuted },
  }));

  return (
    <SafeAreaView style={styles.root}>
      <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()} hitSlop={10}>
        <Ionicons name="chevron-back" size={24} color={colors.text} />
      </TouchableOpacity>

      <View style={styles.glow} />

      <View style={styles.content}>
        <View style={styles.icon}>
          <Ionicons name="mail-outline" size={32} color={colors.lime} />
        </View>

        <Text style={styles.title}>{t('enterCode')}</Text>
        <Text style={styles.subtitle}>
          {t('otpHint')}{'\n'}<Text style={styles.email}>{route?.params?.email || 'email'}</Text>
        </Text>

        <View style={styles.row}>
          {digits.map((d, i) => (
            <TextInput
              key={i}
              ref={(r) => { refs.current[i] = r; }}
              value={d}
              onChangeText={(v) => onChange(v, i)}
              onKeyPress={(e) => onKey(e, i)}
              keyboardType="number-pad"
              maxLength={1}
              style={[styles.box, d ? styles.boxFilled : null]}
              selectionColor={colors.lime}
            />
          ))}
        </View>

        <TouchableOpacity
          style={[styles.confirm, !isComplete && { opacity: 0.4 }]}
          disabled={!isComplete}
          onPress={() => navigation.replace('Main')}
        >
          <Text style={styles.confirmText}>{t('confirm')}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.resend} disabled={seconds > 0} onPress={() => setSeconds(45)}>
          <Text style={[styles.resendText, seconds > 0 && styles.resendDisabled]}>
            {seconds > 0 ? `${t('resend')} ${seconds}с` : t('resend')}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
