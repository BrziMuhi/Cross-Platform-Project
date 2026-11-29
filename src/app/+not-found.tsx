import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function NotFoundScreen() {
  const theme = useTheme();

  return (
    <>
      <Stack.Screen options={{ title: 'Not found' }} />
      <View style={[styles.box, { backgroundColor: theme.background }]}>
        <Text style={[styles.title, { color: theme.text }]}>Page not found</Text>
        <Text style={[styles.message, { color: theme.muted }]}>
          This address does not exist in MySalah.
        </Text>
        <Link
          href="/"
          replace
          style={[styles.link, { backgroundColor: theme.primary, color: theme.onPrimary }]}
        >
          Go to my prayers
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    padding: Spacing.lg,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  message: {
    fontSize: FontSize.body,
    textAlign: 'center',
  },
  link: {
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
    fontSize: FontSize.body,
    fontWeight: '600',
    overflow: 'hidden',
  },
});
