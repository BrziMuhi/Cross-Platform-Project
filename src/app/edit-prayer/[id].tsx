import EmptyState from '@/components/EmptyState';
import PrayerForm from '@/components/PrayerForm';
import { getPrayer } from '@/data/api';
import { usePrayersStore } from '@/store/prayers-store';
import { toFormValues, toPrayerData } from '@/utils/prayer-form';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

export default function EditPrayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const updatePrayer = usePrayersStore((s) => s.updatePrayer);
  const prayer = getPrayer(id);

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
