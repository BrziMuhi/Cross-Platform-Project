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
import { useTheme } from '@/hooks/use-theme';
import { Link, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  const theme = useTheme();

  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.text,
          headerTitleStyle: { color: theme.text },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: theme.background },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'MySalah',
            headerRight: () => (
              <Link href="/about" style={{ color: theme.primary, fontSize: 16 }}>
                About
              </Link>
            ),
          }}
        />
        <Stack.Screen name="about" options={{ title: 'About' }} />
        <Stack.Screen name="prayer/[id]" options={{ title: '' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Not found' }} />
      </Stack>
    </>
  );
}
