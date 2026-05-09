import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, TextInputProps } from 'react-native';
import { useColors, useStyles, radius, spacing } from '../theme';

export function Field({ label, ...props }: { label: string } & TextInputProps) {
  const colors = useColors();
  const styles = useStyles((c) => ({
    label: { color: c.textMuted, fontSize: 12, marginBottom: 6 },
    input: {
      backgroundColor: c.card, borderRadius: radius.md,
      paddingHorizontal: spacing.md, paddingVertical: 14,
      color: c.text, fontSize: 15,
    },
  }));
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.textMuted}
        {...props}
        style={[styles.input, props.style]}
      />
    </View>
  );
}

export function ChipSelect<T extends string>({
  label, value, options, onChange, renderLabel, colorOf,
}: {
  label: string; value: T; options: T[]; onChange: (v: T) => void;
  renderLabel?: (v: T) => string; colorOf?: (v: T) => string;
}) {
  const styles = useStyles((c) => ({
    label: { color: c.textMuted, fontSize: 12, marginBottom: 6 },
    chip: {
      flexDirection: 'row' as const, alignItems: 'center' as const, gap: 6,
      paddingHorizontal: 14, paddingVertical: 10,
      borderRadius: radius.pill, backgroundColor: c.card,
    },
    chipActive: { backgroundColor: c.lime },
    chipText: { color: c.text, fontSize: 13 },
    chipTextActive: { color: c.textOnAccent, fontWeight: '700' as const },
    dot: { width: 8, height: 8, borderRadius: 4 },
  }));
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {options.map((o) => {
          const active = o === value;
          const c = colorOf?.(o);
          return (
            <TouchableOpacity
              key={o}
              onPress={() => onChange(o)}
              style={[styles.chip, active && (c ? { backgroundColor: c } : styles.chipActive)]}
            >
              {c && <View style={[styles.dot, { backgroundColor: c }]} />}
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {renderLabel ? renderLabel(o) : o}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
