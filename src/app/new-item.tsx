import FormField from '@/components/FormField';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';

type PrayerFormValues = {
  name: string;
  description: string;
  repetitions: string;
  category: string;
  status: string;
  hasNotes: boolean;
  notes: string;
};

export default function NewItemScreen() {
  const theme = useTheme();
  const router = useRouter();
  const [values, setValues] = useState<PrayerFormValues>({
    name: '',
    description: '',
    repetitions: '',
    category: '',
    status: '',
    hasNotes: false,
    notes: '',
  });

  function set<K extends keyof PrayerFormValues>(key: K, value: PrayerFormValues[K]) {
    setValues(v => ({ ...v, [key]: value }));
  }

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
      <FormField label="Name" value={values.name} onChangeText={text => set('name', text)} />
      <FormField label="Description" value={values.description} onChangeText={text => set('description', text)} />
      <FormField label="Repetitions" value={values.repetitions} onChangeText={text => set('repetitions', text)} />
      <FormField label="Category" value={values.category} onChangeText={text => set('category', text)} />
      <FormField label="Status" value={values.status} onChangeText={text => set('status', text)} />
      <View style={styles.row}>
        <Text style={{ color: theme.text, fontSize: FontSize.body }}>Add notes</Text>
        <Switch value={values.hasNotes} onValueChange={on => set('hasNotes', on)} accessibilityLabel="Add notes" />
      </View>
      <FormField label="Notes" value={values.notes} onChangeText={text => set('notes', text)} />
      <Pressable onPress={() => console.log(values)} accessibilityRole="button" style={[styles.button, { backgroundColor: theme.primary }]}>
        <Text style={{ color: theme.onPrimary, fontSize: FontSize.body }}>Save</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.md, gap: Spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  button: { padding: Spacing.md, borderRadius: Radius.md, alignItems: 'center' },
});
