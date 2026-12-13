import { deletePrayer, fetchPrayers, setPrayerStatus } from '@/data/api';
import type { Prayer } from '@/types';
import { create } from 'zustand';

type PrayersState = {
  prayers: Prayer[];
  status: 'idle' | 'loading' | 'error' | 'ready';
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  deletePrayer: (id: string) => void;
  setPrayerStatus: (id: string, status: Prayer['status']) => void;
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
  refresh: async () => {
    if (get().status === 'loading') return;
    const prayers = await fetchPrayers();
    set({ prayers, status: 'ready' });
  },
  deletePrayer: (id) => {
    deletePrayer(id);
    set((state) => ({ prayers: state.prayers.filter((p) => p.id !== id) }));
  },
  setPrayerStatus: (id, status) => {
    setPrayerStatus(id, status);
    set((state) => ({
      prayers: state.prayers.map((p) => p.id === id ? { ...p, status } : p),
    }));
  },
}));
