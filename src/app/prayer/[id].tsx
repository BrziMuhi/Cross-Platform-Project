import EmptyState from '@/components/EmptyState';
import { getPrayer } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

export default function PrayerDetailsScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const prayer = getPrayer(id);

  if (!prayer) {
    return (
      <EmptyState
        title="Prayer not found"
        message={`There is no prayer with the id "${id}".`}
      />
    );
  }

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ color: theme.text, fontSize: 20, fontWeight: 'bold' }}>
        {prayer.name}
      </Text>
    </View>
  );
}
