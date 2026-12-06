import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { Stack, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function NewItemScreen() {
  const theme = useTheme();
  const router = useRouter();

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{
        headerLeft: () => (
          <Pressable onPress={close} accessibilityRole="button">
            <Text style={{ color: theme.primary, fontSize: FontSize.body }}>Cancel</Text>
          </Pressable>
        ),
      }} />
      <Text style={[styles.title, { color: theme.text }]}>New prayer item</Text>
      <Text style={{ color: theme.muted }}>Add a custom prayer or daily practice.</Text>
      <Pressable onPress={close} accessibilityRole="button" style={[styles.button, { backgroundColor: theme.primary }]}>
        <Text style={{ color: theme.onPrimary, fontSize: FontSize.body }}>Done</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.lg, gap: Spacing.md },
  title: { fontSize: FontSize.hero, fontWeight: 'bold' },
  button: { padding: Spacing.md, borderRadius: Radius.md, alignItems: 'center' },
});
