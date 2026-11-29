import type { Theme } from '@/constants/theme';
import type { Prayer, PrayerStatus } from '@/types';

type MarkableStatus = Exclude<PrayerStatus, 'pending'>;

/** The three buttons on every prayer card. */
export const STATUS_OPTIONS: { value: MarkableStatus; label: string; icon: string }[] = [
  { value: 'onTime', label: 'On time', icon: '✓' },
  { value: 'late', label: 'Late', icon: '◷' },
  { value: 'missed', label: 'Missed', icon: '✕' },
];

/** Longer text for labels, screen readers and the details screen. */
export const STATUS_TEXT: Record<PrayerStatus, string> = {
  pending: 'Not marked yet',
  onTime: 'Prayed on time',
  late: 'Prayed late',
  missed: 'Missed',
};

export function statusColor(status: PrayerStatus, theme: Theme): string {
  switch (status) {
    case 'onTime':
      return theme.primary;
    case 'late':
      return theme.warning;
    case 'missed':
      return theme.danger;
    default:
      return theme.muted;
  }
}

/** On time and late both count as prayed. */
export function isPrayed(prayer: Prayer): boolean {
  return prayer.status === 'onTime' || prayer.status === 'late';
}
