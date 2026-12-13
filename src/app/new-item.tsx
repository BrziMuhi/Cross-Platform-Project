import PrayerForm from '@/components/PrayerForm';
import { usePrayersStore } from '@/store/prayers-store';
import { emptyPrayerForm, toPrayerData } from '@/utils/prayer-form';
import { useRouter } from 'expo-router';

export default function NewItemScreen() {
  const router = useRouter();
  const addPrayer = usePrayersStore((s) => s.addPrayer);

  return (
    <PrayerForm
      initialValues={emptyPrayerForm}
      submitLabel="Save prayer"
      onSubmit={async values => {
        await addPrayer(toPrayerData(values));
        if (router.canGoBack()) router.back();
        else router.replace('/');
      }}
    />
  );
}
