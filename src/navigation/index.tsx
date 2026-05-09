import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { OnboardingScreen } from '../screens/OnboardingScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { OtpScreen } from '../screens/OtpScreen';
import { TodayScreen } from '../screens/TodayScreen';
import { CalendarScreen } from '../screens/CalendarScreen';
import { GoalsScreen } from '../screens/GoalsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { HubScreen } from '../screens/HubScreen';
import { InsightsScreen } from '../screens/hub/InsightsScreen';
import { AchievementsScreen } from '../screens/hub/AchievementsScreen';
import { TemplatesScreen } from '../screens/hub/TemplatesScreen';
import { CommunitiesScreen } from '../screens/hub/CommunitiesScreen';
import { MindfulnessScreen } from '../screens/hub/MindfulnessScreen';
import { MoodScreen } from '../screens/hub/MoodScreen';
import { MealsScreen } from '../screens/hub/MealsScreen';
import { TipsScreen } from '../screens/hub/TipsScreen';
import { TravelScreen } from '../screens/hub/TravelScreen';
import { LibraryScreen } from '../screens/hub/LibraryScreen';
import { VisionScreen } from '../screens/hub/VisionScreen';

import { useColors, useStyles, radius, spacing } from '../theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Tabs() {
  const colors = useColors();
  const styles = useStyles((c) => ({
    tabBar: {
      position: 'absolute' as const,
      left: spacing.md, right: spacing.md, bottom: spacing.md,
      height: 68, borderRadius: radius.pill,
      backgroundColor: c.card, borderTopWidth: 0,
      paddingHorizontal: spacing.sm,
      elevation: 12, shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
    },
    iconWrap: {
      width: 44, height: 44, borderRadius: 22,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    iconWrapActive: { backgroundColor: c.lime },
  }));
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.lime,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarIcon: ({ color, focused }) => {
          const map: Record<string, any> = {
            Today: 'today', Calendar: 'calendar', Goals: 'flag',
            Hub: 'apps', Profile: 'person',
          };
          return (
            <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
              <Ionicons name={map[route.name]} size={20} color={focused ? colors.textOnAccent : color} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Today" component={TodayScreen} />
      <Tab.Screen name="Calendar" component={CalendarScreen} />
      <Tab.Screen name="Goals" component={GoalsScreen} />
      <Tab.Screen name="Hub" component={HubScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  const colors = useColors();
  const navTheme = {
    ...DefaultTheme,
    dark: colors.isDark,
    colors: {
      ...DefaultTheme.colors,
      background: colors.bg,
      card: colors.bg,
      text: colors.text,
      primary: colors.lime,
      border: colors.border,
      notification: colors.lime,
    },
  };
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Otp" component={OtpScreen} />
        <Stack.Screen name="Main" component={Tabs} />
        <Stack.Screen name="Insights" component={InsightsScreen} />
        <Stack.Screen name="Achievements" component={AchievementsScreen} />
        <Stack.Screen name="Templates" component={TemplatesScreen} />
        <Stack.Screen name="Communities" component={CommunitiesScreen} />
        <Stack.Screen name="Mindfulness" component={MindfulnessScreen} />
        <Stack.Screen name="Mood" component={MoodScreen} />
        <Stack.Screen name="Meals" component={MealsScreen} />
        <Stack.Screen name="Tips" component={TipsScreen} />
        <Stack.Screen name="Travel" component={TravelScreen} />
        <Stack.Screen name="Library" component={LibraryScreen} />
        <Stack.Screen name="Vision" component={VisionScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
