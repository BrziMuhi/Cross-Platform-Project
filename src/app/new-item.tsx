import FilterChip from '@/components/FilterChip';
import FormField from '@/components/FormField';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { PrayerCategory, PrayerStatus } from '@/types';
import { Stack, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, View, type TextInputInstance } from 'react-native';

type PrayerFormValues = {
  name: string;
  description: string;
  repetitions: string;
  category: PrayerCategory | null;
  status: PrayerStatus | null;
  hasNotes: boolean;
  notes: string;
};

export default function NewItemScreen() {
  const theme = useTheme();
  const router = useRouter();
  const descriptionRef = useRef<TextInputInstance>(null);
  const notesRef = useRef<TextInputInstance>(null);
  const repetitionsRef = useRef<TextInputInstance>(null);
  const [values, setValues] = useState<PrayerFormValues>({
    name: '',
    description: '',
    repetitions: '',
    category: null,
    status: null,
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
        onSubmitEditing={() => (values.hasNotes ? notesRef : repetitionsRef).current?.focus()}
      />
      <View style={styles.group}>
        <Text style={[styles.label, { color: theme.text }]}>Category</Text>
        <View style={styles.chips} accessibilityRole="radiogroup">
          {(['obligatory', 'custom'] as const).map(category => (
            <FilterChip
              key={category}
              label={category === 'obligatory' ? 'Obligatory' : 'Custom'}
              selected={values.category === category}
              onPress={() => set('category', category)}
            />
          ))}
        </View>
      </View>
      <View style={styles.group}>
        <Text style={[styles.label, { color: theme.text }]}>Status</Text>
        <View style={styles.chips} accessibilityRole="radiogroup">
          {([
            { value: 'pending', label: 'Pending' },
            { value: 'onTime', label: 'On time' },
            { value: 'late', label: 'Late' },
            { value: 'missed', label: 'Missed' },
          ] as const).map(status => (
            <FilterChip
              key={status.value}
              label={status.label}
              selected={values.status === status.value}
              onPress={() => set('status', status.value)}
            />
          ))}
        </View>
      </View>
      <View style={styles.row}>
        <Text style={{ color: theme.text, fontSize: FontSize.body }}>Add notes</Text>
        <Switch value={values.hasNotes} onValueChange={on => set('hasNotes', on)} trackColor={{ true: theme.primary, false: theme.border }} accessibilityLabel="Add notes" />
      </View>
      {values.hasNotes ? (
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
      ) : null}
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
  group: { gap: Spacing.xs },
  label: { fontSize: FontSize.body, fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  button: { padding: Spacing.md, borderRadius: Radius.md, alignItems: 'center' },
});
