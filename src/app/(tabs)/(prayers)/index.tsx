import EmptyState from '@/components/EmptyState';
import FilterChip from '@/components/FilterChip';
import PrayerCalendar from '@/components/PrayerCalendar';
import PrayerCard from '@/components/PrayerCard';
import SummaryRow from '@/components/SummaryRow';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { deletePrayer, fetchPrayers, setPrayerStatus } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import type { Prayer, PrayerCategory, PrayerStatus } from '@/types';
import { formatLongDate, todayKey } from '@/utils/date';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Status = 'loading' | 'error' | 'ready';
type Filter = 'all' | PrayerCategory;

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'obligatory', label: 'obligatory' },
  { value: 'custom', label: 'custom' },
];

type Sort = 'default' | 'newest' | 'name';

const SORTS: { value: Sort; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'newest', label: 'Newest' },
  { value: 'name', label: 'A–Z' },
];

export default function HomeScreen() {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth = (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns;

  const [prayers, setPrayers] = useState<Prayer[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [attempt, setAttempt] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<Filter>('all');

  const [sort, setSort] = useState<Sort>('default');

  const [selectedDate, setSelectedDate] = useState(todayKey);

  // Only the prayers of the day picked in the calendar.
  const dayPrayers = prayers.filter((p) => p.date === selectedDate);

  const filtered =
    filter === 'all' ? dayPrayers : dayPrayers.filter((p) => p.category === filter);

  // Sort a copy so the original order in state never changes.
  const visible =
    sort === 'newest'
      ? [...filtered].sort(
          (a, b) => b.date.localeCompare(a.date) || Number(b.id) - Number(a.id)
        )
      : sort === 'name'
        ? [...filtered].sort((a, b) => a.name.localeCompare(b.name))
        : filtered;

  useFocusEffect(useCallback(() => {
    let ignore = false;

    fetchPrayers()
      .then((data) => {
        if (!ignore) {
          setPrayers(data);
          setStatus('ready');
        }
      })
      .catch(() => {
        if (!ignore) setStatus('error');
      });

    return () => {
      ignore = true;
    };
  }, [attempt]));

  function retry() {
    setStatus('loading');
    setAttempt((a) => a + 1);
  }

  function confirmDelete(prayer: Prayer) {
    Alert.alert('Delete prayer?', `"${prayer.name}" will be removed.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deletePrayer(prayer.id);
          setPrayers((list) => list.filter((p) => p.id !== prayer.id));
        },
      },
    ]);
  }

  function changeStatus(id: string, status: PrayerStatus) {
    setPrayerStatus(id, status);
    setPrayers((list) => list.map((p) => (p.id === id ? { ...p, status } : p)));
  }

  async function refresh() {
    setRefreshing(true);
    try {
      const data = await fetchPrayers();
      setPrayers(data);
    } catch {
      // Keep the old items visible if the refresh fails.
    } finally {
      setRefreshing(false);
    }
  }

  if (status === 'loading') {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Text style={[styles.errorText, { color: theme.text }]}>
          Could not load prayers
        </Text>
        <Pressable
          onPress={retry}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.primary },
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
            Try again
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      key={columns}
      numColumns={columns}
      columnWrapperStyle={columns > 1 ? { gap: Spacing.md } : undefined}
      style={{ backgroundColor: theme.background }}
      data={visible}
      keyExtractor={(prayer) => prayer.id}
      refreshing={refreshing}
      onRefresh={refresh}
      renderItem={({ item }) => (
        <PrayerCard
          prayer={item}
          style={{ width: cardWidth }}
          onPress={() =>
            router.push({ pathname: '/prayer/[id]', params: { id: item.id } })
          }
          onLongPress={() => confirmDelete(item)}
          onChangeStatus={(status) => changeStatus(item.id, status)}
        />
      )}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={[styles.heading, { color: theme.primary }]}>
            My Daily Prayers
          </Text>
          <PrayerCalendar
            prayers={prayers}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />
          <Text style={[styles.dateLabel, { color: theme.text }]}>
            {selectedDate === todayKey() ? 'Today · ' : ''}
            {formatLongDate(selectedDate)}
          </Text>
          <SummaryRow prayers={dayPrayers} />
          <View style={styles.chipRow}>
            {FILTERS.map((f) => (
              <FilterChip
                key={f.value}
                label={f.label}
                selected={filter === f.value}
                onPress={() => setFilter(f.value)}
              />
            ))}
          </View>
          <View style={styles.chipRow}>
            {SORTS.map((s) => (
              <FilterChip
                key={s.value}
                label={s.label}
                selected={sort === s.value}
                onPress={() => setSort(s.value)}
              />
            ))}
          </View>
        </View>
      }
      ListHeaderComponentStyle={{ marginBottom: Spacing.md }}
      ListEmptyComponent={
        prayers.length === 0 ? (
          <EmptyState
            title="No prayers yet"
            message="Your prayers will appear here."
          />
        ) : dayPrayers.length === 0 ? (
          <EmptyState
            title="No prayers on this day"
            message="Pick another day in the calendar."
          />
        ) : (
          <EmptyState
            title={`No ${filter} prayers`}
            message="Choose another category."
          />
        )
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
  dateLabel: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
  },
  errorText: {
    fontSize: FontSize.body,
    textAlign: 'center',
  },
  button: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
});
