import type { Prayer } from '@/types';
import { prayers } from './prayers';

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
  return prayers;
}

/** Route params are always strings, and the mock ids are strings too. */
export function getPrayer(id: string): Prayer | undefined {
  return prayers.find((prayer) => prayer.id === id);
}
