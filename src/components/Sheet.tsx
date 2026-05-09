import React from 'react';
import { Modal, View, Text, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useStyles, radius, spacing, font } from '../theme';
import { useT } from '../i18n';

type Props = {
  visible: boolean;
  title: string;
  onClose: () => void;
  onSubmit?: () => void;
  submitLabel?: string;
  submitDisabled?: boolean;
  children: React.ReactNode;
};

export function Sheet({ visible, title, onClose, onSubmit, submitLabel, submitDisabled, children }: Props) {
  const colors = useColors();
  const t = useT();
  const styles = useStyles((c) => ({
    backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' as const },
    dismiss: { flex: 1 },
    sheet: {
      backgroundColor: c.bgElevated,
      borderTopLeftRadius: radius.xl,
      borderTopRightRadius: radius.xl,
      padding: spacing.lg,
      paddingBottom: spacing.xl + 16,
    },
    header: { flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'center' as const, marginBottom: spacing.lg },
    title: { ...font.title, color: c.text, fontSize: 20 },
    body: { gap: spacing.md, marginBottom: spacing.lg },
    submit: {
      height: 56, borderRadius: radius.pill, backgroundColor: c.lime,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    submitText: { color: c.textOnAccent, fontWeight: '700' as const, fontSize: 16 },
  }));
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <TouchableOpacity style={styles.dismiss} activeOpacity={1} onPress={onClose} />
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.sheet}>
            <View style={styles.header}>
              <Text style={styles.title}>{title}</Text>
              <TouchableOpacity onPress={onClose} hitSlop={10}>
                <Ionicons name="close" size={24} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
            <View style={styles.body}>{children}</View>
            {onSubmit && (
              <TouchableOpacity
                style={[styles.submit, submitDisabled && { opacity: 0.4 }]}
                disabled={submitDisabled}
                onPress={onSubmit}
              >
                <Text style={styles.submitText}>{submitLabel || t('confirm')}</Text>
              </TouchableOpacity>
            )}
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}
