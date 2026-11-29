import type { Prayer, PrayerCategory, PrayerStatus } from '@/types';
import { addDays, toDateKey } from '@/utils/date';

// Mock history: the last 60 days of prayers, generated so the calendar
// tracker has something to show. The same dates always give the same
// results, so the data does not change between reloads.

const DAYS_OF_HISTORY = 60;
const USER_ID = 'demo-user';

type DailyItem = {
  name: string;
  category: PrayerCategory;
  description: string;
  seed: string;
};

const DAILY: DailyItem[] = [
  { name: 'Fajr', category: 'obligatory', description: 'Morning prayer', seed: 'fajr' },
  { name: 'Dhuhr', category: 'obligatory', description: 'Midday prayer', seed: 'dhuhr' },
  { name: 'Asr', category: 'obligatory', description: 'Afternoon prayer', seed: 'asr' },
  { name: 'Maghrib', category: 'obligatory', description: 'Sunset prayer', seed: 'maghrib' },
  { name: 'Isha', category: 'obligatory', description: 'Night prayer', seed: 'isha' },
  { name: 'Morning Adhkar', category: 'custom', description: 'Daily morning remembrance', seed: 'adhkar' },
  { name: 'Quran Reading', category: 'custom', description: 'Read five pages of the Quran', seed: 'quran' },
];

/** A stable pseudo-random number in [0, 1) for a piece of text. */
function chance(text: string): number {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) / 4294967296;
}

function buildHistory(): Prayer[] {
  const today = new Date();
  const list: Prayer[] = [];
  let missedYesterday: string[] = [];

  for (let offset = DAYS_OF_HISTORY - 1; offset >= 0; offset--) {
    const date = toDateKey(addDays(today, -offset));
    const isToday = offset === 0;

    // Make-up (qada) prayers for the obligatory prayers missed the day before.
    for (const name of missedYesterday) {
      list.push({
        id: String(list.length + 1),
        userId: USER_ID,
        name: `Qada – ${name}`,
        category: 'qada',
        date,
        status: !isToday && chance(`${date}-qada-${name}`) < 0.6 ? 'onTime' : 'pending',
        description: `Make-up for a missed ${name} prayer`,
        photoUrl: 'https://picsum.photos/seed/qada/600/400',
      });
    }
    missedYesterday = [];

    DAILY.forEach((item, index) => {
      const obligatory = item.category === 'obligatory';
      const roll = chance(`${date}-${item.name}`);
      const onTimeRate = obligatory ? 0.7 : 0.5;
      const lateRate = obligatory ? 0.85 : 0.6;

      let status: PrayerStatus =
        roll < onTimeRate ? 'onTime' : roll < lateRate ? 'late' : 'missed';

      // Today: only the first three prayers are marked, the rest are still open.
      if (isToday && (!obligatory || index >= 3)) status = 'pending';

      if (status === 'missed' && obligatory && !isToday) {
        missedYesterday.push(item.name);
      }

      list.push({
        id: String(list.length + 1),
        userId: USER_ID,
        name: item.name,
        category: item.category,
        date,
        status,
        description: item.description,
        photoUrl: `https://picsum.photos/seed/${item.seed}/600/400`,
        ...(status === 'onTime' && roll < 0.08 ? { notes: 'Prayed in the mosque' } : {}),
      });
    });
  }

  return list;
}

export const prayers: Prayer[] = buildHistory();
