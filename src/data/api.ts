import type { Prayer } from '@/types';
import { prayers } from './prayers';
import { todayKey } from '@/utils/date';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Lab 6, Task 8 stress test: uncomment and return `many` instead of `prayers`
// to scroll through 200 items, then switch back.
// const many: Prayer[] = Array.from({ length: 200 }, (_, i) => ({
//   ...prayers[i % prayers.length],
//   id: String(i + 1),
// }));

export async function fetchPrayers(options: { fail?: boolean } = {}): Promise<Prayer[]> {
  await wait(800);
  if (options.fail) throw new Error('Could not load prayers');
  return [...prayers];
}

/** Route params are always strings, and the mock ids are strings too. */
export function getPrayer(id: string): Prayer | undefined {
  return prayers.find((prayer) => prayer.id === id);
}

function nextPrayerId() {
  return prayers.reduce((max, prayer) => Math.max(max, Number(prayer.id) || 0), 0) + 1;
}

let nextId = nextPrayerId();

export function restorePrayers(saved: Prayer[]) {
  prayers.splice(0, prayers.length, ...saved);
  nextId = nextPrayerId();
}

export async function savePrayer(data: Omit<Prayer, 'id' | 'userId' | 'date' | 'photoUrl'>): Promise<Prayer> {
  await wait(600);
  const id = String(nextId++);
  const prayer: Prayer = {
    ...data,
    id,
    userId: 'demo-user',
    date: todayKey(),
    photoUrl: 'https://picsum.photos/seed/prayer/600/400',
  };
  prayers.unshift(prayer);
  return prayer;
}

export function deletePrayer(id: string) {
  const index = prayers.findIndex(prayer => prayer.id === id);
  if (index !== -1) prayers.splice(index, 1);
}

export function setPrayerStatus(id: string, status: Prayer['status']) {
  const index = prayers.findIndex(prayer => prayer.id === id);
  if (index !== -1) prayers[index] = { ...prayers[index], status };
}

export async function updatePrayer(id: string, data: Omit<Prayer, 'id' | 'userId' | 'date' | 'photoUrl'>): Promise<Prayer> {
  await wait(600);
  const index = prayers.findIndex(prayer => prayer.id === id);
  if (index === -1) throw new Error('Prayer not found');
  const prayer = { ...prayers[index], ...data };
  prayers[index] = prayer;
  return prayer;
}
