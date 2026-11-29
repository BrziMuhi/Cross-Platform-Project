import EmptyState from '@/components/EmptyState';
import PrayerCard from '@/components/PrayerCard';
import SummaryRow from '@/components/SummaryRow';
import { FontSize, Spacing } from '@/constants/theme';
import { prayers } from '@/data/prayers';
import { useTheme } from '@/hooks/use-theme';
import { FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth = (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns;

  return (
    <FlatList
      key={columns}
      numColumns={columns}
      columnWrapperStyle={columns > 1 ? { gap: Spacing.md } : undefined}
      style={{ backgroundColor: theme.background }}
      data={prayers}
      keyExtractor={(prayer) => prayer.id}
      renderItem={({ item }) => (
        <PrayerCard prayer={item} style={{ width: cardWidth }} />
      )}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={[styles.heading, { color: theme.primary }]}>
            My Daily Prayers
          </Text>
          <SummaryRow prayers={prayers} />
        </View>
      }
      ListHeaderComponentStyle={{ marginBottom: Spacing.md }}
      ListEmptyComponent={
        <EmptyState
          title="No prayers yet"
          message="Your prayers will appear here."
        />
      }
      ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
      contentContainerStyle={{
        flexGrow: 1,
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
