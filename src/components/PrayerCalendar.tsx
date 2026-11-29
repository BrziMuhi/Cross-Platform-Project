import { isPrayed } from '@/constants/status';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Prayer } from '@/types';
import {
  addDays,
  daysInMonth,
  formatLongDate,
  fromDateKey,
  MONTHS,
  startOfWeek,
  toDateKey,
  todayKey,
  WEEKDAYS_SHORT,
  weekdayIndex,
} from '@/utils/date';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type DayStats = { done: number; total: number };

type PrayerCalendarProps = {
  prayers: Prayer[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
};

/**
 * Prayer history tracker: a week strip that expands into a month grid.
 * Each day is coloured by how many obligatory prayers were completed.
 */
export default function PrayerCalendar({
  prayers,
  selectedDate,
  onSelectDate,
}: PrayerCalendarProps) {
  const theme = useTheme();
  const today = todayKey();
  const selected = fromDateKey(selectedDate);

  const [expanded, setExpanded] = useState(false);
  const [month, setMonth] = useState(
    () => new Date(selected.getFullYear(), selected.getMonth(), 1)
  );

  // Completed / total obligatory prayers per day.
  const stats = new Map<string, DayStats>();
  for (const prayer of prayers) {
    if (prayer.category !== 'obligatory') continue;
    const day = stats.get(prayer.date) ?? { done: 0, total: 0 };
    day.total += 1;
    if (isPrayed(prayer)) day.done += 1;
    stats.set(prayer.date, day);
  }

  function colorsFor(s: DayStats | undefined) {
    if (!s || s.total === 0) return { bg: 'transparent', fg: theme.text };
    const ratio = s.done / s.total;
    if (ratio === 1) return { bg: theme.primary, fg: theme.onPrimary };
    if (ratio >= 0.6) return { bg: `${theme.primary}99`, fg: theme.text };
    if (ratio > 0) return { bg: `${theme.primary}40`, fg: theme.text };
    return { bg: `${theme.danger}40`, fg: theme.text };
  }

  function select(key: string) {
    onSelectDate(key > today ? today : key);
  }

  function toggle() {
    if (!expanded) {
      setMonth(new Date(selected.getFullYear(), selected.getMonth(), 1));
    }
    setExpanded((e) => !e);
  }

  function changeMonth(delta: number) {
    setMonth((m) => new Date(m.getFullYear(), m.getMonth() + delta, 1));
  }

  function renderDay(key: string, compact: boolean) {
    const s = stats.get(key);
    const { bg, fg } = colorsFor(s);
    const isSelected = key === selectedDate;
    const isFuture = key > today;
    const date = fromDateKey(key);
    const label = s
      ? `${formatLongDate(key)}, ${s.done} of ${s.total} prayers prayed`
      : formatLongDate(key);

    return (
      <Pressable
        key={key}
        onPress={() => select(key)}
        disabled={isFuture}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ selected: isSelected, disabled: isFuture }}
        style={[styles.dayCell, compact ? styles.weekCell : styles.monthCell]}
      >
        {compact && (
          <Text style={[styles.weekday, { color: theme.muted }]}>
            {WEEKDAYS_SHORT[weekdayIndex(date)]}
          </Text>
        )}
        <View
          style={[
            styles.dayCircle,
            { backgroundColor: bg },
            isSelected && { borderColor: theme.text, borderWidth: 2 },
            isFuture && { opacity: 0.3 },
          ]}
        >
          <Text
            style={[
              styles.dayNumber,
              { color: fg },
              key === today && styles.today,
            ]}
          >
            {date.getDate()}
          </Text>
        </View>
        {compact && (
          <Text style={[styles.ratio, { color: theme.muted }]}>
            {s ? `${s.done}/${s.total}` : ' '}
          </Text>
        )}
      </Pressable>
    );
  }

  // Week strip: Monday–Sunday around the selected day.
  const weekStart = startOfWeek(selected);
  const weekKeys = Array.from({ length: 7 }, (_, i) => toDateKey(addDays(weekStart, i)));

  // Month grid: blank cells before the 1st, then every day of the month.
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const leading = weekdayIndex(month);
  const monthKeys = Array.from({ length: daysInMonth(year, monthIndex) }, (_, i) =>
    toDateKey(new Date(year, monthIndex, i + 1))
  );
  const isCurrentMonth = toDateKey(month).slice(0, 7) >= today.slice(0, 7);

  return (
    <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <View style={styles.topRow}>
        <Text style={[styles.title, { color: theme.text }]}>Prayer history</Text>
        <View style={styles.actions}>
          {selectedDate !== today && (
            <Pressable onPress={() => onSelectDate(today)} accessibilityRole="button" hitSlop={8}>
              <Text style={[styles.link, { color: theme.primary }]}>Today</Text>
            </Pressable>
          )}
          <Pressable
            onPress={toggle}
            accessibilityRole="button"
            accessibilityLabel={expanded ? 'Show week' : 'Show month'}
            hitSlop={8}
          >
            <Text style={[styles.link, { color: theme.primary }]}>
              {expanded ? 'Week ▴' : 'Month ▾'}
            </Text>
          </Pressable>
        </View>
      </View>

      {expanded ? (
        <>
          <View style={styles.navRow}>
            <ArrowButton label="‹" accessibilityLabel="Previous month" onPress={() => changeMonth(-1)} />
            <Text style={[styles.navTitle, { color: theme.text }]}>
              {MONTHS[monthIndex]} {year}
            </Text>
            <ArrowButton
              label="›"
              accessibilityLabel="Next month"
              onPress={() => changeMonth(1)}
              disabled={isCurrentMonth}
            />
          </View>

          <View style={styles.grid}>
            {WEEKDAYS_SHORT.map((d) => (
              <Text key={d} style={[styles.monthCell, styles.weekdayHeader, { color: theme.muted }]}>
                {d.charAt(0)}
              </Text>
            ))}
            {Array.from({ length: leading }, (_, i) => (
              <View key={`blank-${i}`} style={styles.monthCell} />
            ))}
            {monthKeys.map((key) => renderDay(key, false))}
          </View>

          <View style={styles.legend}>
            <LegendDot color={theme.primary} label="All 5" />
            <LegendDot color={`${theme.primary}99`} label="Most" />
            <LegendDot color={`${theme.primary}40`} label="Some" />
            <LegendDot color={`${theme.danger}40`} label="None" />
          </View>
        </>
      ) : (
        <View style={styles.navRow}>
          <ArrowButton
            label="‹"
            accessibilityLabel="Previous week"
            onPress={() => select(toDateKey(addDays(selected, -7)))}
          />
          <View style={styles.weekRow}>{weekKeys.map((key) => renderDay(key, true))}</View>
          <ArrowButton
            label="›"
            accessibilityLabel="Next week"
            onPress={() => select(toDateKey(addDays(selected, 7)))}
            disabled={weekKeys[6] >= today}
          />
        </View>
      )}
    </View>
  );
}

function ArrowButton({
  label,
  accessibilityLabel,
  onPress,
  disabled,
}: {
  label: string;
  accessibilityLabel: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: !!disabled }}
      hitSlop={8}
      style={[styles.arrow, disabled && { opacity: 0.3 }]}
    >
      <Text style={[styles.arrowText, { color: theme.text }]}>{label}</Text>
    </Pressable>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  const theme = useTheme();
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={[styles.legendText, { color: theme.muted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    borderWidth: 1,
    borderRadius: Radius.md,
    padding: Spacing.sm,
    gap: Spacing.sm,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xs,
  },
  title: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  link: {
    fontSize: FontSize.small,
    fontWeight: '600',
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navTitle: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  arrow: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  arrowText: {
    fontSize: 24,
    fontWeight: '600',
  },
  weekRow: {
    flex: 1,
    flexDirection: 'row',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekCell: {
    flex: 1,
    gap: 2,
  },
  monthCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekdayHeader: {
    aspectRatio: undefined,
    paddingVertical: Spacing.xs,
    textAlign: 'center',
    fontSize: FontSize.small,
    fontWeight: '600',
  },
  weekday: {
    fontSize: 11,
  },
  dayCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayNumber: {
    fontSize: FontSize.small,
    fontWeight: '500',
  },
  today: {
    fontWeight: '900',
    textDecorationLine: 'underline',
  },
  ratio: {
    fontSize: 10,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 11,
  },
});
