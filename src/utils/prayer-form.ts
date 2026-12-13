import type { Prayer, PrayerCategory, PrayerStatus } from '@/types';

export type PrayerFormValues = {
  name: string;
  description: string;
  repetitions: string;
  category: PrayerCategory | null;
  status: PrayerStatus | null;
  hasNotes: boolean;
  notes: string;
};

export type PrayerFormErrors = Partial<Record<keyof PrayerFormValues, string>>;

export function parseRepetitions(text: string) {
  return Number(text.trim().replace(',', '.'));
}

export function validatePrayer(values: PrayerFormValues): PrayerFormErrors {
  const errors: PrayerFormErrors = {};
  const name = values.name.trim();
  const repetitions = parseRepetitions(values.repetitions);

  if (!name) errors.name = 'Enter a name.';
  else if (name.length > 60) errors.name = 'Use at most 60 characters.';

  if (!values.repetitions.trim()) errors.repetitions = 'Enter the repetitions.';
  else if (!Number.isFinite(repetitions) || repetitions <= 0) errors.repetitions = 'Enter a number above 0.';
  else if (!Number.isSafeInteger(repetitions)) errors.repetitions = 'Enter a whole number.';

  if (values.category !== 'obligatory' && values.category !== 'custom') errors.category = 'Choose a category.';
  if (values.status !== 'pending' && values.status !== 'onTime' && values.status !== 'late' && values.status !== 'missed') errors.status = 'Choose a status.';

  return errors;
}

export function toPrayerData(values: PrayerFormValues): Omit<Prayer, 'id' | 'userId' | 'date' | 'photoUrl'> {
  return {
    name: values.name.trim(),
    description: values.description.trim(),
    repetitions: parseRepetitions(values.repetitions),
    category: values.category!,
    status: values.status!,
    notes: values.hasNotes ? values.notes.trim() || undefined : undefined,
  };
}

export const emptyPrayerForm: PrayerFormValues = {
  name: '',
  description: '',
  repetitions: '',
  category: null,
  status: null,
  hasNotes: false,
  notes: '',
};

export function toFormValues(prayer: Prayer): PrayerFormValues {
  return {
    name: prayer.name,
    description: prayer.description,
    repetitions: String(prayer.repetitions ?? 1),
    category: prayer.category,
    status: prayer.status,
    hasNotes: Boolean(prayer.notes),
    notes: prayer.notes ?? '',
  };
}
