import FilterChip from '@/components/FilterChip';
import FormField from '@/components/FormField';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { savePrayer } from '@/data/api';
import { toPrayerData, validatePrayer, type PrayerFormValues } from '@/utils/prayer-form';
import { Stack, useRouter } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRef, useState } from 'react';
import { ActivityIndicator, Keyboard, KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Switch, Text, View, type TextInputInstance } from 'react-native';

export default function NewItemScreen() {
  const theme = useTheme();
  const router = useRouter();
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();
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

  const [showErrors, setShowErrors] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const savingRef = useRef(false);
  const errors = validatePrayer(values);
  const visibleErrors = showErrors ? errors : {};
  const isValid = Object.keys(errors).length === 0;

  async function submit() {
    setShowErrors(true);
    if (!isValid || savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    setSaveError(null);
    Keyboard.dismiss();

    try {
      await savePrayer(toPrayerData(values));
      close();
    } catch {
      setSaveError('Could not save the prayer. Try again.');
      savingRef.current = false;
      setSaving(false);
    }
  }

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
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <Stack.Screen options={{
        headerLeft: () => (
          <Pressable onPress={close} disabled={saving} accessibilityRole="button">
            <Text style={{ color: theme.primary, fontSize: FontSize.body }}>Cancel</Text>
          </Pressable>
        ),
      }} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[styles.content, { paddingBottom: Spacing.lg + insets.bottom }]}
      >
        <FormField
          label="Name"
          error={visibleErrors.name}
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
          {visibleErrors.category ? <Text style={[styles.error, { color: theme.danger }]}>{visibleErrors.category}</Text> : null}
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
          {visibleErrors.status ? <Text style={[styles.error, { color: theme.danger }]}>{visibleErrors.status}</Text> : null}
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
          error={visibleErrors.repetitions}
          ref={repetitionsRef}
          value={values.repetitions}
          onChangeText={text => set('repetitions', text)}
          keyboardType="number-pad"
          autoCapitalize="none"
          returnKeyType="done"
        />
        {saveError ? <Text style={[styles.error, { color: theme.danger }]}>{saveError}</Text> : null}
        <Pressable
          onPress={submit}
          disabled={saving}
          accessibilityRole="button"
          accessibilityState={{ disabled: saving, busy: saving }}
          style={[styles.button, { backgroundColor: theme.primary, opacity: saving ? 0.7 : 1 }]}
        >
          {saving ? <ActivityIndicator color={theme.onPrimary} /> : <Text style={{ color: theme.onPrimary, fontSize: FontSize.body }}>Save</Text>}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: Spacing.md, gap: Spacing.sm },
  error: { fontSize: FontSize.small },
  group: { gap: Spacing.xs },
  label: { fontSize: FontSize.body, fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  button: { padding: Spacing.md, borderRadius: Radius.md, alignItems: 'center' },
});
