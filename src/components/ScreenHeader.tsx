import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useStyles, spacing, font } from '../theme';

export function ScreenHeader({
  title, subtitle, onBack, right,
}: {
  title: string; subtitle?: string; onBack?: () => void; right?: React.ReactNode;
}) {
  const colors = useColors();
  const styles = useStyles((c) => ({
    row: {
      flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'center' as const,
      padding: spacing.lg,
    },
    back: {
      width: 40, height: 40, borderRadius: 20,
      backgroundColor: c.card,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    title: { ...font.title, color: c.text },
    subtitle: { color: c.textMuted, marginTop: 4, fontSize: 13 },
  }));
  return (
    <View style={styles.row}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, flex: 1 }}>
        {onBack && (
          <TouchableOpacity onPress={onBack} style={styles.back} hitSlop={10}>
            <Ionicons name="chevron-back" size={22} color={colors.text} />
          </TouchableOpacity>
        )}
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>
      {right}
    </View>
  );
}
