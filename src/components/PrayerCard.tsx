import { STATUS_OPTIONS, STATUS_TEXT, statusColor } from '@/constants/status';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Prayer, PrayerStatus } from '@/types';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

type PrayerCardProps = {
  prayer: Prayer;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  onLongPress?: () => void;
  onChangeStatus?: (status: PrayerStatus) => void;
};

export default function PrayerCard({
  prayer,
  style,
  onPress,
  onLongPress,
  onChangeStatus,
}: PrayerCardProps) {
  const theme = useTheme();
  const categoryLabel =
    prayer.category.charAt(0).toUpperCase() + prayer.category.slice(1);
  const statusLabel = STATUS_TEXT[prayer.status];

  function choose(status: PrayerStatus) {
    // Tapping the selected button again clears the mark.
    onChangeStatus?.(prayer.status === status ? 'pending' : status);
  }

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border },
        style,
      ]}
    >
      <Pressable
        onPress={onPress}
        onLongPress={onLongPress}
        accessibilityRole="button"
        accessibilityLabel={`${prayer.name}, ${prayer.description}, ${categoryLabel}, ${statusLabel}`}
        accessibilityHint="Opens the prayer. Long press to delete."
        android_ripple={{ color: theme.border }}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: prayer.photoUrl }}
            style={styles.image}
            resizeMode="cover"
          />

          <Text
            style={[
              styles.badge,
              { backgroundColor: theme.primary, color: theme.onPrimary },
            ]}
          >
            {categoryLabel}
          </Text>
        </View>

        <View style={styles.content}>
          <Text style={[styles.title, { color: theme.text }]}>
            {prayer.name}
          </Text>

          <Text style={[styles.details, { color: theme.muted }]}>
            {prayer.description}
          </Text>

          <Text style={[styles.status, { color: statusColor(prayer.status, theme) }]}>
            {statusLabel}
          </Text>
        </View>
      </Pressable>

      <View style={styles.buttonRow}>
        {STATUS_OPTIONS.map((option) => {
          const selected = prayer.status === option.value;
          const color = statusColor(option.value, theme);

          return (
            <Pressable
              key={option.value}
              onPress={() => choose(option.value)}
              accessibilityRole="button"
              accessibilityLabel={`Mark ${prayer.name} as ${STATUS_TEXT[option.value].toLowerCase()}`}
              accessibilityState={{ selected }}
              style={({ pressed }) => [
                styles.statusButton,
                {
                  borderColor: color,
                  backgroundColor: selected ? color : 'transparent',
                },
                pressed && styles.pressed,
              ]}
            >
              <Text
                style={[
                  styles.statusButtonText,
                  { color: selected ? theme.onPrimary : color },
                ]}
              >
                {option.icon} {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.6,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    aspectRatio: 16 / 9,
  },
  badge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
    fontSize: FontSize.small,
    fontWeight: '600',
    overflow: 'hidden',
  },
  content: {
    padding: Spacing.md,
    paddingBottom: Spacing.sm,
    gap: Spacing.xs,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  details: {
    fontSize: FontSize.small,
  },
  status: {
    fontSize: FontSize.small,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
  },
  statusButton: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.xs,
  },
  statusButtonText: {
    fontSize: FontSize.small,
    fontWeight: '700',
  },
});
