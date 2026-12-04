import { useTheme } from '@/hooks/use-theme';
import { Text, View } from 'react-native';

export default function StatsScreen() {
  const theme = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <Text style={{ color: theme.text }}>Statistics</Text>
    </View>
  );
}
