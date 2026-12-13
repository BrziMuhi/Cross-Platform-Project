import { FontSize, Radius, Spacing } from '@/constants/theme';
import EmptyState from '@/components/EmptyState';
import { usePrayersStore } from '@/store/prayers-store';
import { useTheme } from '@/hooks/use-theme';
import { todayKey } from '@/utils/date';
import { Link } from 'expo-router';
import { useShallow } from 'zustand/react/shallow';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function StatsScreen() {
  const theme = useTheme();
  const { prayers, status } = usePrayersStore(
    useShallow((s) => ({ prayers: s.prayers, status: s.status }))
  );
  const load = usePrayersStore((s) => s.load);

  if (status === 'idle' || status === 'loading') {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Text style={{ color: theme.text }}>Could not load prayers</Text>
        <Pressable onPress={() => void load()} accessibilityRole="button">
          <Text style={{ color: theme.primary }}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  const items = prayers.filter((p) => p.date === todayKey());
  if (items.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.background }}>
        <EmptyState title="No prayers today" message="Add a prayer to see today's statistics." />
      </View>
    );
  }

  const completed = items.filter((p) => p.status === 'onTime' || p.status === 'late');
  const first = items.find((p) => p.status === 'pending') ?? items[0];
  const stats = [
    { label: 'Total', value: items.length },
    { label: 'Completed', value: completed.length },
    { label: 'On time', value: items.filter((p) => p.status === 'onTime').length },
    { label: 'Late', value: items.filter((p) => p.status === 'late').length },
    { label: 'Missed', value: items.filter((p) => p.status === 'missed').length },
    { label: 'Pending', value: items.filter((p) => p.status === 'pending').length },
  ];

  return (
    <ScrollView style={{ backgroundColor: theme.background }} contentContainerStyle={styles.content}>
      <Text style={[styles.title, { color: theme.primary }]}>Today's statistics</Text>
      <Text style={{ color: theme.muted }}>Based on today's prayer records</Text>
      {stats.map((stat) => (
        <View key={stat.label} style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={{ color: theme.text, fontSize: FontSize.body }}>{stat.label}</Text>
          <Text style={{ color: theme.primary, fontSize: FontSize.title, fontWeight: 'bold' }}>{stat.value}</Text>
        </View>
      ))}
      {first && (
        <Link href={{ pathname: '/prayer/[id]', params: { id: first.id } }} withAnchor style={{ color: theme.primary, fontSize: FontSize.body }}>
          Open {first.name}
        </Link>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.md },
  content: { padding: Spacing.md, gap: Spacing.md },
  title: { fontSize: FontSize.hero, fontWeight: 'bold' },
  card: { padding: Spacing.md, borderRadius: Radius.md, borderWidth: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
