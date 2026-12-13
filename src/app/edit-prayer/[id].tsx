import EmptyState from '@/components/EmptyState';
import PrayerForm from '@/components/PrayerForm';
import { useTheme } from '@/hooks/use-theme';
import { usePrayer, usePrayersStore } from '@/store/prayers-store';
import { toFormValues, toPrayerData } from '@/utils/prayer-form';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

export default function EditPrayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const updatePrayer = usePrayersStore((s) => s.updatePrayer);
  const prayer = usePrayer(id);
  const status = usePrayersStore((s) => s.status);
  const theme = useTheme();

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
        <EmptyState title="Prayer not found" message="This prayer does not exist." />
      </>
    );
  }

  return (
    <PrayerForm
      key={id}
      initialValues={toFormValues(prayer)}
      submitLabel="Save changes"
      onSubmit={async values => {
        await updatePrayer(id, toPrayerData(values));
        if (router.canGoBack()) router.back();
        else router.replace('/');
      }}
    />
  );
}
