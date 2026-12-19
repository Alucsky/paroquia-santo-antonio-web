import {
  type Celebration,
  celebrations,
  sacramentCelebrations,
} from "@/content/celebrations";
import {
  type CalendarDate,
  getUpcomingCelebrations,
  getZonedNow,
} from "@/utils/upcoming-celebrations";

export type AgendaEntry = {
  id: string;
  date: CalendarDate;
  time: string | null;
};

// The patron's days are the same every year: thirteen days of prayer from
// June 1st and the feast on June 13th.
const PATRON_DAYS = [
  { id: "trezena", month: 6, day: 1 },
  { id: "patron-feast", month: 6, day: 13 },
] as const;

const monthlyCelebrations: Celebration[] = [
  ...celebrations.filter((item) => item.recurrence.type !== "weekly"),
  ...sacramentCelebrations.filter((item) => item.id === "baptism"),
];

function toKey(date: CalendarDate): number {
  return date.year * 10_000 + date.month * 100 + date.day;
}

export function getParishAgenda(now: Date, limit = 4): AgendaEntry[] {
  const today = getZonedNow(now);

  const monthly: AgendaEntry[] = getUpcomingCelebrations(
    now,
    monthlyCelebrations,
    { limit, horizonDays: 62 },
  ).map(({ celebration, date }) => ({
    id: celebration.id,
    date,
    time: celebration.time,
  }));

  const yearly: AgendaEntry[] = PATRON_DAYS.map(({ id, month, day }) => {
    const thisYear = { year: today.year, month, day };
    const date =
      toKey(thisYear) >= toKey(today)
        ? thisYear
        : { ...thisYear, year: today.year + 1 };
    return { id, date, time: null };
  });

  return [...monthly, ...yearly].sort((a, b) => {
    const byDate = toKey(a.date) - toKey(b.date);
    return byDate !== 0 ? byDate : (a.time ?? "").localeCompare(b.time ?? "");
  });
}
