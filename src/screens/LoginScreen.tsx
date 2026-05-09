import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColors, useStyles, radius, spacing, font } from '../theme';
import { useT } from '../i18n';

export function LoginScreen({ navigation }: any) {
  const colors = useColors();
  const t = useT();
  const [email, setEmail] = useState('');

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg, padding: spacing.lg },
    header: { marginTop: spacing.xl, marginBottom: spacing.xl },
    title: { ...font.title, color: c.text, marginBottom: 8 },
    subtitle: { ...font.body, color: c.textMuted },
    form: { gap: spacing.md },
    label: { color: c.textMuted, fontSize: 12, marginBottom: -4 },
    input: {
      backgroundColor: c.card, borderRadius: radius.md,
      paddingHorizontal: spacing.md, paddingVertical: 18,
      color: c.text, fontSize: 16,
    },
    btn: { height: 56, borderRadius: radius.pill, alignItems: 'center' as const, justifyContent: 'center' as const },
    btnPrimary: { backgroundColor: c.lime },
    btnPrimaryText: { color: c.textOnAccent, fontSize: 16, fontWeight: '700' as const },
    btnSocial: { backgroundColor: c.card, borderWidth: 1, borderColor: c.border },
    btnSocialText: { color: c.text, fontSize: 15, fontWeight: '500' as const },
    divider: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: spacing.md, marginVertical: spacing.sm },
    line: { flex: 1, height: 1, backgroundColor: c.border },
    dividerText: { color: c.textMuted, fontSize: 12 },
  }));

  const Social = ({ label, onPress }: { label: string; onPress: () => void }) => (
    <TouchableOpacity style={[styles.btn, styles.btnSocial]} onPress={onPress}>
      <Text style={styles.btnSocialText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('loginTitle')}</Text>
        <Text style={styles.subtitle}>{t('loginSub')}</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>{t('email')}</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          placeholderTextColor={colors.textMuted}
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />

        <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={() => navigation.navigate('Otp', { email })}>
          <Text style={styles.btnPrimaryText}>{t('getCode')}</Text>
        </TouchableOpacity>

        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.dividerText}>{t('or')}</Text>
          <View style={styles.line} />
        </View>

        <Social label="Google" onPress={() => navigation.navigate('Main')} />
        <Social label="Apple" onPress={() => navigation.navigate('Main')} />
        <Social label="Facebook" onPress={() => navigation.navigate('Main')} />
      </View>
    </SafeAreaView>
  );
}
