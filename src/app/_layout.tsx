/*
 * Root Stack
 * ├── (tabs): NativeTabs
 * │   ├── (prayers): Stack
 * │   │   ├── index (daily prayers and calendar)
 * │   │   └── prayer/[id] (prayer details)
 * │   └── stats: Stack
 * │       └── index (prayer statistics)
 * ├── about
 * ├── new-item (modal)
 * └── +not-found
 */
import { useHeaderOptions } from '@/hooks/use-header-options';
import { usePrayersStore } from '@/store/prayers-store';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const headerOptions = useHeaderOptions();
  const load = usePrayersStore((state) => state.load);

  useEffect(() => {
    if (usePrayersStore.getState().status === 'idle') void load();
  }, [load]);

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="new-item" options={{ title: 'Add Prayer Item', presentation: 'modal' }} />
        <Stack.Screen name="edit-prayer/[id]" options={{ title: 'Edit Prayer Item', presentation: 'modal' }} />
        <Stack.Screen name="about" options={{ title: 'About' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Not found' }} />
      </Stack>
    </>
  );
}
