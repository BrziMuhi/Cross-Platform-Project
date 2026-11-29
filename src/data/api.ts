import type { Prayer } from '@/types';
import { prayers } from './prayers';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchPrayers(options: { fail?: boolean } = {}): Promise<Prayer[]> {
  await wait(800);
  if (options.fail) throw new Error('Could not load prayers');
  return prayers;
}
