import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Lang = 'ru' | 'en';
export type ThemeKey = 'dark' | 'light' | 'autumn' | 'ocean' | 'rose';

type Settings = {
  lang: Lang;
  theme: ThemeKey;
  notifications: boolean;
  animations: boolean;
  setLang: (l: Lang) => void;
  setTheme: (t: ThemeKey) => void;
  setNotifications: (v: boolean) => void;
  setAnimations: (v: boolean) => void;
};

export const useSettings = create<Settings>()(
  persist(
    (set) => ({
      lang: 'ru',
      theme: 'dark',
      notifications: true,
      animations: true,
      setLang: (lang) => set({ lang }),
      setTheme: (theme) => set({ theme }),
      setNotifications: (notifications) => set({ notifications }),
      setAnimations: (animations) => set({ animations }),
    }),
    { name: 'smart-schedule-settings', storage: createJSONStorage(() => AsyncStorage) }
  )
);

export const useLang = () => useSettings((s) => s.lang);
