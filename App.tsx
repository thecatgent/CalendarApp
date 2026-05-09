import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation';
import { useColors } from './src/theme';

function StatusBarThemed() {
  const colors = useColors();
  return <StatusBar style={colors.isDark ? 'light' : 'dark'} />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBarThemed />
      <RootNavigator />
    </SafeAreaProvider>
  );
}
