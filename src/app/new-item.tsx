import PrayerForm from '@/components/PrayerForm';
import { savePrayer } from '@/data/api';
import { emptyPrayerForm, toPrayerData } from '@/utils/prayer-form';
import { useRouter } from 'expo-router';

export default function NewItemScreen() {
  const router = useRouter();

  return (
    <PrayerForm
      initialValues={emptyPrayerForm}
      submitLabel="Save prayer"
      onSubmit={async values => {
        await savePrayer(toPrayerData(values));
        if (router.canGoBack()) router.back();
        else router.replace('/');
      }}
    />
  );
}
