import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useSettings, type ThemeKey } from './settings';
export type { ThemeKey } from './settings';

export const radius = { sm: 12, md: 20, lg: 28, xl: 32, pill: 999 };
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
export const font = {
  display: { fontSize: 56, fontWeight: '700' as const, letterSpacing: -2 },
  title: { fontSize: 24, fontWeight: '700' as const },
  h2: { fontSize: 18, fontWeight: '600' as const },
  body: { fontSize: 14, fontWeight: '400' as const },
  caption: { fontSize: 12, fontWeight: '500' as const },
};

export const categories = {
  work: { color: '#5B5BFF', label: 'Работа', labelEn: 'Work' },
  study: { color: '#B8A5FF', label: 'Учёба', labelEn: 'Study' },
  sport: { color: '#C8FF3D', label: 'Спорт', labelEn: 'Sport' },
  rest: { color: '#FF9F7A', label: 'Отдых', labelEn: 'Rest' },
  personal: { color: '#7AD3FF', label: 'Личное', labelEn: 'Personal' },
} as const;
export type CategoryKey = keyof typeof categories;

export type Palette = {
  bg: string;
  bgElevated: string;
  card: string;
  cardLight: string;
  lime: string;
  lavender: string;
  indigo: string;
  text: string;
  textMuted: string;
  textOnAccent: string;
  border: string;
  success: string;
  danger: string;
  isDark: boolean;
};

export const palettes: Record<ThemeKey, Palette> = {
  dark: {
    bg: '#0E0E0E', bgElevated: '#1A1A1A', card: '#1F1F1F', cardLight: '#F5EFE6',
    lime: '#C8FF3D', lavender: '#B8A5FF', indigo: '#5B5BFF',
    text: '#FFFFFF', textMuted: '#8A8A8A', textOnAccent: '#0E0E0E',
    border: '#2A2A2A', success: '#C8FF3D', danger: '#FF6B6B', isDark: true,
  },
  light: {
    bg: '#F7F4EE', bgElevated: '#FFFFFF', card: '#FFFFFF', cardLight: '#FFFFFF',
    lime: '#A8DD2C', lavender: '#8B7FE8', indigo: '#5B5BFF',
    text: '#0E0E0E', textMuted: '#7A7A7A', textOnAccent: '#0E0E0E',
    border: '#E5E0D6', success: '#7AB81C', danger: '#E5443B', isDark: false,
  },
  autumn: {
    bg: '#1A0F0A', bgElevated: '#241511', card: '#2B1A14', cardLight: '#FBE4C8',
    lime: '#FFB347', lavender: '#E27D60', indigo: '#C13B2D',
    text: '#FBE4C8', textMuted: '#9A7355', textOnAccent: '#1A0F0A',
    border: '#3A241D', success: '#FFB347', danger: '#E5443B', isDark: true,
  },
  ocean: {
    bg: '#06141F', bgElevated: '#0C2030', card: '#102A3F', cardLight: '#E0F4FF',
    lime: '#5BC0EB', lavender: '#9F7AEA', indigo: '#3D5AFE',
    text: '#E0F4FF', textMuted: '#6B8AA3', textOnAccent: '#06141F',
    border: '#1B3950', success: '#5BC0EB', danger: '#FF7A7A', isDark: true,
  },
  rose: {
    bg: '#1A0E14', bgElevated: '#241420', card: '#2B1A28', cardLight: '#FFE5EE',
    lime: '#FF6B9D', lavender: '#FFB6C1', indigo: '#C71585',
    text: '#FFE5EE', textMuted: '#A07585', textOnAccent: '#1A0E14',
    border: '#3A1F2E', success: '#FF6B9D', danger: '#FF4444', isDark: true,
  },
};

export function useColors(): Palette {
  const theme = useSettings((s) => s.theme);
  return palettes[theme] || palettes.dark;
}

export function useStyles<T extends StyleSheet.NamedStyles<T>>(
  maker: (c: Palette) => T | StyleSheet.NamedStyles<T>
): T {
  const colors = useColors();
  return useMemo(() => StyleSheet.create(maker(colors) as T), [colors]) as T;
}

export const colors = palettes.dark;
