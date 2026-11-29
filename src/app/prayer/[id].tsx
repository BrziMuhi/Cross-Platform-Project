import { useTheme } from '@/hooks/use-theme';
import { useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';

export default function PrayerDetailsScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();

  return <Text style={{ color: theme.text, padding: 16 }}>Details of prayer {id}</Text>;
}
