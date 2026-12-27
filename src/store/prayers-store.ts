import { todayKey } from '@/utils/date';
import { prayers as initialPrayers } from '@/data/prayers';
import type { Prayer } from '@/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type PrayerData = Omit<Prayer, 'id' | 'userId' | 'date' | 'photoUrl'>;

type PrayersState = {
  prayers: Prayer[];
  hydrated: boolean;
  resetPrayers: () => Promise<void>;
  addPrayer: (data: PrayerData) => void;
  updatePrayer: (id: string, data: PrayerData) => void;
  deletePrayer: (id: string) => void;
  setPrayerStatus: (id: string, status: Prayer['status']) => void;
};

export const usePrayersStore = create<PrayersState>()(
  persist(
    (set) => ({
      prayers: initialPrayers,
      hydrated: false,
      resetPrayers: async () => {
        await set({ prayers: initialPrayers });
      },
      addPrayer: (data) => {
        const prayer: Prayer = {
          ...data,
          id: String(Date.now()),
          userId: 'demo-user',
          date: todayKey(),
          photoUrl: 'https://picsum.photos/seed/prayer/600/400',
        };
        set((state) => ({ prayers: [prayer, ...state.prayers] }));
      },
      updatePrayer: (id, data) => {
        set((state) => ({
          prayers: state.prayers.map((p) => p.id === id ? { ...p, ...data } : p),
        }));
      },
      deletePrayer: (id) => {
        set((state) => ({ prayers: state.prayers.filter((p) => p.id !== id) }));
      },
      setPrayerStatus: (id, status) => {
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
      onRehydrateStorage: () => () => {
        usePrayersStore.setState({ hydrated: true });
      },
    },
  ),
);

export function usePrayer(id: string) {
  return usePrayersStore((s) => s.prayers.find((prayer) => prayer.id === id));
}
