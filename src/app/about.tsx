import { FontSize, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { usePrayersStore } from '@/store/prayers-store';
import { useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AboutScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const hydrated = usePrayersStore((s) => s.hydrated);
  const resetPrayers = usePrayersStore((s) => s.resetPrayers);
  const [resetting, setResetting] = useState(false);
  const [message, setMessage] = useState('');

  async function reset() {
    setResetting(true);
    setMessage('');
    try {
      await resetPrayers();
      setMessage('Sample prayers restored.');
    } catch {
      setMessage('Could not save the reset. Please try again.');
    } finally {
      setResetting(false);
    }
  }

  function confirmReset() {
    const warning = 'This will replace all your prayer records and notes with sample data. This cannot be undone.';
    if (Platform.OS === 'web') {
      if (window.confirm(warning)) void reset();
      return;
    }
    Alert.alert('Reset prayer data?', warning, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: reset },
    ]);
  }

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.container,
        { paddingBottom: Spacing.md + insets.bottom },
      ]}
    >
      <Text style={[styles.title, { color: theme.primary }]}>MySalah</Text>
      <Text style={[styles.text, { color: theme.text }]}>
        MySalah helps you keep track of your five daily prayers and your
        personal worship practices, such as morning adhkar and Quran reading.
      </Text>
      <Text style={[styles.text, { color: theme.text }]}>
        Mark each prayer as on time, late or missed, and use the calendar to
        look back at your history and see how consistent you have been.
      </Text>
      <Text style={[styles.small, { color: theme.muted }]}>
        IT 3003 Cross-Platform Development · International Burch University
      </Text>
      <Pressable
        accessibilityRole="button"
        disabled={!hydrated || resetting}
        onPress={confirmReset}
        style={({ pressed }) => [
          styles.resetButton,
          { opacity: pressed || !hydrated || resetting ? 0.5 : 1 },
        ]}
      >
        <Text style={[styles.text, { color: theme.danger }]}>Reset prayer data</Text>
      </Pressable>
      {message ? (
        <Text accessibilityLiveRegion="polite" style={[styles.small, { color: theme.text }]}>
          {message}
        </Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
    gap: Spacing.md,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
  },
  text: {
    fontSize: FontSize.body,
    lineHeight: 24,
  },
  small: {
    fontSize: FontSize.small,
  },
  resetButton: {
    alignSelf: 'flex-start',
    minHeight: 48,
    justifyContent: 'center',
  },
});
