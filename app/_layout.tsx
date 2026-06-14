import '../global.css';

import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useDailyStore } from '@/stores/dailyStore';
import { useSavedStore } from '@/stores/savedStore';
import { useSettingsStore } from '@/stores/settingsStore';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Amiri_400Regular: require('@expo-google-fonts/amiri/Amiri_400Regular.ttf'),
    Amiri_700Bold: require('@expo-google-fonts/amiri/Amiri_700Bold.ttf'),
    Inter_400Regular: require('@expo-google-fonts/inter/Inter_400Regular.ttf'),
    Inter_500Medium: require('@expo-google-fonts/inter/Inter_500Medium.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      useSettingsStore.getState().loadSettings();
      useDailyStore.getState().loadDaily();
      useSavedStore.getState().loadSaved();
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="daily-ayah"
          options={{ presentation: 'modal', headerShown: false }}
        />
        <Stack.Screen
          name="saved-detail"
          options={{ presentation: 'modal', headerShown: false }}
        />
        <Stack.Screen
          name="story-detail"
          options={{ presentation: 'modal', headerShown: false }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}
