import FormField from '@/components/FormField';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { Stack, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, View, type TextInputInstance } from 'react-native';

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
  const descriptionRef = useRef<TextInputInstance>(null);
  const categoryRef = useRef<TextInputInstance>(null);
  const statusRef = useRef<TextInputInstance>(null);
  const notesRef = useRef<TextInputInstance>(null);
  const repetitionsRef = useRef<TextInputInstance>(null);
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
      <FormField
        label="Name"
        value={values.name}
        onChangeText={text => set('name', text)}
        keyboardType="default"
        autoCapitalize="words"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => descriptionRef.current?.focus()}
      />
      <FormField
        label="Description"
        ref={descriptionRef}
        value={values.description}
        onChangeText={text => set('description', text)}
        keyboardType="default"
        autoCapitalize="sentences"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => categoryRef.current?.focus()}
      />
      <FormField
        label="Category"
        ref={categoryRef}
        value={values.category}
        onChangeText={text => set('category', text)}
        keyboardType="default"
        autoCapitalize="none"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => statusRef.current?.focus()}
      />
      <FormField
        label="Status"
        ref={statusRef}
        value={values.status}
        onChangeText={text => set('status', text)}
        keyboardType="default"
        autoCapitalize="none"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => notesRef.current?.focus()}
      />
      <View style={styles.row}>
        <Text style={{ color: theme.text, fontSize: FontSize.body }}>Add notes</Text>
        <Switch value={values.hasNotes} onValueChange={on => set('hasNotes', on)} accessibilityLabel="Add notes" />
      </View>
      <FormField
        label="Notes"
        ref={notesRef}
        value={values.notes}
        onChangeText={text => set('notes', text)}
        keyboardType="default"
        autoCapitalize="sentences"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => repetitionsRef.current?.focus()}
      />
      <FormField
        label="Repetitions"
        ref={repetitionsRef}
        value={values.repetitions}
        onChangeText={text => set('repetitions', text)}
        keyboardType="number-pad"
        autoCapitalize="none"
        returnKeyType="done"
      />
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
