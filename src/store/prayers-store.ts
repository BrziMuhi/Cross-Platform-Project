import { fetchPrayers } from '@/data/api';
import type { Prayer } from '@/types';
import { create } from 'zustand';

type PrayersState = {
  prayers: Prayer[];
  status: 'idle' | 'loading' | 'error' | 'ready';
  load: () => Promise<void>;
};

export const usePrayersStore = create<PrayersState>()((set, get) => ({
  prayers: [],
  status: 'idle',
  load: async () => {
    if (get().status === 'loading') return;
    set({ status: 'loading' });
    try {
      const prayers = await fetchPrayers();
      set({ prayers, status: 'ready' });
    } catch {
      set({ status: 'error' });
    }
  },
}));
