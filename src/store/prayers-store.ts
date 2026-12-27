import { deletePrayer, fetchPrayers, restorePrayers, savePrayer, setPrayerStatus, updatePrayer } from '@/data/api';
import { prayers as initialPrayers } from '@/data/prayers';
import type { Prayer } from '@/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type PrayerData = Omit<Prayer, 'id' | 'userId' | 'date' | 'photoUrl'>;

type PrayersState = {
  prayers: Prayer[];
  status: 'idle' | 'loading' | 'error' | 'ready';
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addPrayer: (data: PrayerData) => Promise<void>;
  updatePrayer: (id: string, data: PrayerData) => Promise<void>;
  deletePrayer: (id: string) => void;
  setPrayerStatus: (id: string, status: Prayer['status']) => void;
};

export const usePrayersStore = create<PrayersState>()(
  persist(
    (set, get, store) =>     ({
      prayers: [...initialPrayers],
      status: 'idle',
      load: async () => {
        if (get().status === 'loading') return;
        await store.persist.rehydrate();
        restorePrayers(get().prayers);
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
      addPrayer: async (data) => {
        const prayer = await savePrayer(data);
        set((state) => ({ prayers: [prayer, ...state.prayers.filter((p) => p.id !== prayer.id)] }));
      },
      updatePrayer: async (id, data) => {
        const prayer = await updatePrayer(id, data);
        set((state) => ({
          prayers: state.prayers.map((p) => p.id === id ? prayer : p),
        }));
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
    }),
    {
      name: 'my-salah-prayers',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ prayers: state.prayers }),
      version: 1,
      skipHydration: true,
    },
  ),
);

export function usePrayer(id: string) {
  return usePrayersStore((s) => s.prayers.find((prayer) => prayer.id === id));
}
