import { statusColor } from '@/constants/status';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Prayer, PrayerStatus } from '@/types';
import { StyleSheet, Text, View } from 'react-native';

type SummaryRowProps = {
  prayers: Prayer[];
};

export default function SummaryRow({ prayers }: SummaryRowProps) {
  const theme = useTheme();

  const count = (status: PrayerStatus) =>
    prayers.reduce((total, p) => total + (p.status === status ? 1 : 0), 0);

  const summary: { label: string; status: PrayerStatus }[] = [
    { label: 'On time', status: 'onTime' },
    { label: 'Late', status: 'late' },
    { label: 'Missed', status: 'missed' },
    { label: 'Not marked', status: 'pending' },
  ];

  return (
    <View style={styles.summaryRow}>
      {summary.map((item) => (
        <View
          key={item.label}
          style={[
            styles.summaryBox,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text
            style={[
              styles.summaryValue,
              { color: item.status === 'pending' ? theme.text : statusColor(item.status, theme) },
            ]}
          >
            {count(item.status)}
          </Text>
          <Text style={[styles.summaryLabel, { color: theme.muted }]}>
            {item.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  summaryRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  summaryBox: {
    flex: 1,
    minWidth: 0,
    padding: Spacing.sm,
    gap: Spacing.xs,
    borderWidth: 1,
    borderRadius: Radius.md,
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
  },
  summaryLabel: {
    fontSize: FontSize.small,
    textAlign: 'center',
  },
});
