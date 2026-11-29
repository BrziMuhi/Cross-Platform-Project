import { FontSize, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AboutScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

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
});
