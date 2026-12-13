export type PrayerCategory = 'obligatory' | 'custom';

/** pending = not marked yet; onTime / late both count as prayed. */
export type PrayerStatus = 'pending' | 'onTime' | 'late' | 'missed';

export type Prayer = {
  id: string;
  userId: string;
  name: string;
  category: PrayerCategory;
  date: string;
  status: PrayerStatus;
  description: string;
  photoUrl: string;
  notes?: string;
  repetitions?: number;
};
