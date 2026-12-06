import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';
import { Link, Stack } from 'expo-router';

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function PrayersLayout() {
  const theme = useTheme();
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: 'MySalah',
          headerLeft: () => (
            <Link href="/new-item" style={{ color: theme.primary, fontSize: 16 }}>
              Add
            </Link>
          ),
          headerRight: () => (
            <Link href="/about" style={{ color: theme.primary, fontSize: 16 }}>
              About
            </Link>
          ),
        }}
      />
      <Stack.Screen name="prayer/[id]" options={{ title: '' }} />
    </Stack>
  );
}
