import PrayerCard from '@/components/PrayerCard';
import SummaryRow from '@/components/SummaryRow';
import { FontSize, Spacing } from '@/constants/theme';
import { prayers } from '@/data/prayers';
import { useTheme } from '@/hooks/use-theme';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <FlatList
      style={{ backgroundColor: theme.background }}
      data={prayers}
      keyExtractor={(prayer) => prayer.id}
      renderItem={({ item }) => <PrayerCard prayer={item} />}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={[styles.heading, { color: theme.primary }]}>
            My Daily Prayers
          </Text>
          <SummaryRow prayers={prayers} />
        </View>
      }
      ListHeaderComponentStyle={{ marginBottom: Spacing.md }}
      ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
      contentContainerStyle={{
        padding: Spacing.md,
        paddingBottom: Spacing.md + insets.bottom,
      }}
    />
  );
}

const styles = StyleSheet.create({
  header: {
    gap: Spacing.md,
  },
  heading: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
  },
});
