import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Prayer } from '@/types';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

type PrayerCardProps = {
  prayer: Prayer;
  style?: StyleProp<ViewStyle>;
  onLongPress?: () => void;
};

export default function PrayerCard({ prayer, style, onLongPress }: PrayerCardProps) {
  const theme = useTheme();
  const categoryLabel =
    prayer.category.charAt(0).toUpperCase() + prayer.category.slice(1);
  const statusLabel = prayer.completed ? 'Completed' : 'Not completed';

  return (
    <Pressable
      onPress={() => console.log('Open', prayer.id)}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityLabel={`${prayer.name}, ${prayer.description}, ${categoryLabel}, ${statusLabel}`}
      accessibilityHint="Long press to delete"
      android_ripple={{ color: theme.border }}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border },
        pressed && styles.pressed,
        style,
      ]}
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

        <Text style={[styles.status, { color: theme.primary }]}>
          {statusLabel}
        </Text>
      </View>
    </Pressable>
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
});
