import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColors, useStyles, radius, spacing, font } from '../theme';
import { useT } from '../i18n';

const { width } = Dimensions.get('window');

export function OnboardingScreen({ navigation }: any) {
  const t = useT();
  const [page, setPage] = useState(0);

  const SLIDES = [
    { emoji: '🌿', title: t('onboardTitle1'), desc: t('onboardDesc1') },
    { emoji: '🎯', title: t('onboardTitle2'), desc: t('onboardDesc2') },
    { emoji: '✨', title: t('onboardTitle3'), desc: t('onboardDesc3') },
  ];

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    slide: { flex: 1, alignItems: 'center' as const, justifyContent: 'center' as const, padding: spacing.xl },
    emoji: { fontSize: 96, marginBottom: spacing.lg },
    title: { ...font.title, color: c.text, textAlign: 'center' as const, marginBottom: spacing.md },
    desc: { ...font.body, color: c.textMuted, textAlign: 'center' as const, lineHeight: 22, maxWidth: 320 },
    dots: { flexDirection: 'row' as const, justifyContent: 'center' as const, gap: 8, marginBottom: spacing.lg },
    dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: c.border },
    dotActive: { backgroundColor: c.lime, width: 24 },
    actions: { padding: spacing.lg, gap: spacing.md },
    btn: { height: 56, borderRadius: radius.pill, alignItems: 'center' as const, justifyContent: 'center' as const },
    btnPrimary: { backgroundColor: c.lime },
    btnPrimaryText: { color: c.textOnAccent, fontSize: 16, fontWeight: '700' as const },
    skip: { color: c.textMuted, textAlign: 'center' as const, fontSize: 14 },
  }));

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / width))}
      >
        {SLIDES.map((s, i) => (
          <View key={i} style={[styles.slide, { width }]}>
            <Text style={styles.emoji}>{s.emoji}</Text>
            <Text style={styles.title}>{s.title}</Text>
            <Text style={styles.desc}>{s.desc}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.dots}>
        {SLIDES.map((_, i) => (
          <View key={i} style={[styles.dot, page === i && styles.dotActive]} />
        ))}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.btnPrimaryText}>{t('start')}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Main')}>
          <Text style={styles.skip}>{t('skip')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
