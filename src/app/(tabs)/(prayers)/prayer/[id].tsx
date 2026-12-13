import EmptyState from '@/components/EmptyState';
import PrayerDetails from '@/components/PrayerDetails';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { usePrayer, usePrayersStore } from '@/store/prayers-store';
import { useTheme } from '@/hooks/use-theme';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

export default function PrayerDetailsScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const prayer = usePrayer(id);
  const status = usePrayersStore((s) => s.status);

  function backToList() {
    // Opened directly from its address there is no history to go back to.
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  if (status !== 'ready') {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.background }}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (!prayer) {
    return (
      <>
        <Stack.Screen options={{ title: 'Not found' }} />
        <EmptyState
          title="Prayer not found"
          message={`There is no prayer with the id "${id}".`}
        />
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{
        title: prayer.name,
        headerRight: () => (
          <Pressable
            onPress={() => router.push({ pathname: '/edit-prayer/[id]', params: { id } })}
            accessibilityRole="button"
          >
            <Text style={{ color: theme.primary, fontSize: FontSize.body }}>Edit</Text>
          </Pressable>
        ),
      }} />
      <PrayerDetails
        prayer={prayer}
        footer={
          <Pressable
            onPress={backToList}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.button,
              { borderColor: theme.primary },
              pressed && { opacity: 0.6 },
            ]}
          >
            <Text style={[styles.buttonText, { color: theme.primary }]}>
              Back to the list
            </Text>
          </Pressable>
        }
      />
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    marginTop: Spacing.sm,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderRadius: Radius.pill,
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
});
