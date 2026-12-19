import { Box, Link, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { type Celebration, celebrations } from "@/content/celebrations";
import { routes } from "@/content/routes";
import { useNow } from "@/hooks/use-now";
import { toIntlLocale } from "@/lib/i18n";
import {
  addDays,
  capitalizeFirst,
  formatSpokenTime,
  formatWeekday,
  getUpcomingCelebrations,
  getWeekday,
  getZonedNow,
  type UpcomingCelebration,
} from "@/utils/upcoming-celebrations";

const WEEKDAYS = [0, 1, 2, 3, 4, 5, 6];

function weeklyOn(weekday: number): Celebration[] {
  return celebrations
    .filter(
      (item) =>
        item.recurrence.type === "weekly" &&
        item.recurrence.weekday === weekday,
    )
    .sort((a, b) => a.time.localeCompare(b.time));
}

// The week of the Matriz as a printed parish bulletin: seven lines, the fixed
// Masses of each day and today's line marked.
export function WeekBoard() {
  const { t } = useTranslation("common");
  const { locale } = useRouter();
  const intlLocale = toIntlLocale(locale);
  const now = useNow();
  const today = now ? getZonedNow(now) : null;
  const todayWeekday = today ? getWeekday(today) : null;
  const [next] = now
    ? getUpcomingCelebrations(now, celebrations, { limit: 1 })
    : [];

  const dayLabel = (item: UpcomingCelebration) => {
    if (item.daysAhead === 0) return t("upcoming.today");
    if (item.daysAhead === 1) return t("upcoming.tomorrow");
    return formatWeekday(getWeekday(item.date), intlLocale);
  };

  const monthly = t("board.monthly", { returnObjects: true }) as string[];

  return (
    <Box
      as="section"
      className="bulletin"
      aria-label={t("board.title")}
      data-testid="week-board"
    >
      <Text className="bulletin__rubric">{t("board.place")}</Text>
      <Text as="h2" className="bulletin__title">
        {t("board.title")}
      </Text>

      <Text
        className="bulletin__next"
        aria-live="polite"
        data-testid="week-board-next"
      >
        {next ? (
          <>
            {t("board.next")}{" "}
            <strong>
              {dayLabel(next)}, {t("upcoming.at")}{" "}
              {formatSpokenTime(next.celebration.time, intlLocale)}
            </strong>
            . {t(`celebrations.${next.celebration.id}.title`)}.
          </>
        ) : (
          " "
        )}
      </Text>

      <Box as="ol" className="bulletin__week">
        {WEEKDAYS.map((weekday) => {
          const items = weeklyOn(weekday);
          const isToday = weekday === todayWeekday;
          const date =
            today && todayWeekday !== null
              ? addDays(today, weekday - todayWeekday).day
              : null;
          const titles = [
            ...new Set(items.map((item) => t(`celebrations.${item.id}.title`))),
          ];
          return (
            <Box
              as="li"
              key={weekday}
              className="bulletin__day"
              data-today={isToday ? "true" : "false"}
              data-empty={items.length === 0 ? "true" : "false"}
              aria-current={isToday ? "date" : undefined}
              data-testid="week-board-day"
            >
              <span className="bulletin__date">{date ?? ""}</span>
              <span className="bulletin__name">
                {capitalizeFirst(formatWeekday(weekday, intlLocale))}
                {isToday ? (
                  <span className="bulletin__today">{t("board.today")}</span>
                ) : null}
              </span>
              <span className="bulletin__leader" aria-hidden="true" />
              {items.length > 0 ? (
                <span className="bulletin__times">
                  <strong>
                    {items
                      .map((item) => formatSpokenTime(item.time, intlLocale))
                      .join(t("upcoming.and"))}
                  </strong>
                  <span>{titles.join(", ")}</span>
                </span>
              ) : (
                <span className="bulletin__none">{t("weekly.noMass")}</span>
              )}
            </Box>
          );
        })}
      </Box>

      <Box className="bulletin__monthly">
        <Text className="bulletin__rubric">{t("board.monthlyTitle")}</Text>
        <ul>
          {monthly.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </Box>

      <Link asChild className="bulletin__more">
        <NextLink href={routes.schedule}>{t("upcoming.allTimes")}</NextLink>
      </Link>
    </Box>
  );
}
