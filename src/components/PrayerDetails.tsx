import { STATUS_TEXT, statusColor } from '@/constants/status';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Prayer } from '@/types';
import { formatDate } from '@/utils/format';
import type { ReactNode } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type PrayerDetailsProps = {
  prayer: Prayer;
  /** Extra content at the end of the screen, e.g. a back button. */
  footer?: ReactNode;
};

export default function PrayerDetails({ prayer, footer }: PrayerDetailsProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const facts = [
    {
      label: 'Category',
      value: prayer.category.charAt(0).toUpperCase() + prayer.category.slice(1),
      color: theme.text,
    },
    {
      label: 'Status',
      value: STATUS_TEXT[prayer.status],
      color: prayer.status === 'pending' ? theme.text : statusColor(prayer.status, theme),
    },
    { label: 'Date', value: formatDate(prayer.date), color: theme.text },
  ];

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.container,
        { paddingBottom: Spacing.md + insets.bottom },
      ]}
    >
      <View style={styles.content}>
        <Image
          source={{ uri: prayer.photoUrl }}
          style={styles.image}
          resizeMode="cover"
          accessibilityIgnoresInvertColors
        />

        <View style={styles.titleBlock}>
          <Text style={[styles.title, { color: theme.text }]}>{prayer.name}</Text>
          <Text style={[styles.subtitle, { color: theme.muted }]}>
            {prayer.description}
          </Text>
        </View>

        <View style={styles.factRow}>
          {facts.map((fact) => (
            <View
              key={fact.label}
              style={[
                styles.factBox,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <Text style={[styles.factValue, { color: fact.color }]}>{fact.value}</Text>
              <Text style={[styles.factLabel, { color: theme.muted }]}>{fact.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.notes}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Repetitions</Text>
          <Text style={[styles.notesText, { color: theme.text }]}>{prayer.repetitions ?? 1}</Text>
        </View>

        <View style={styles.notes}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Notes</Text>
          <Text style={[styles.notesText, { color: prayer.notes ? theme.text : theme.muted }]}>
            {prayer.notes ?? 'No notes for this prayer.'}
          </Text>
        </View>

        {footer}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
  },
  content: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    gap: Spacing.md,
  },
  image: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: Radius.md,
  },
  titleBlock: {
    gap: Spacing.xs,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: FontSize.body,
  },
  factRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  factBox: {
    flex: 1,
    minWidth: 0,
    padding: Spacing.sm,
    gap: Spacing.xs,
    borderWidth: 1,
    borderRadius: Radius.md,
    alignItems: 'center',
  },
  factValue: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  factLabel: {
    fontSize: FontSize.small,
  },
  notes: {
    gap: Spacing.xs,
  },
  sectionTitle: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  notesText: {
    fontSize: FontSize.body,
    lineHeight: 24,
  },
});
