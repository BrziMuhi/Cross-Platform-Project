import EmptyState from '@/components/EmptyState';
import PrayerDetails from '@/components/PrayerDetails';
import { getPrayer } from '@/data/api';
import { Stack, useLocalSearchParams } from 'expo-router';

export default function PrayerDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const prayer = getPrayer(id);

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
      <Stack.Screen options={{ title: prayer.name }} />
      <PrayerDetails prayer={prayer} />
    </>
  );
}
