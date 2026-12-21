import { Box, Link, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { celebrations } from "@/content/celebrations";
import { routes } from "@/content/routes";
import { useNow } from "@/hooks/use-now";
import { toIntlLocale } from "@/lib/i18n";
import {
  capitalizeFirst,
  formatCalendarDate,
  formatSpokenTime,
  formatWeekday,
  getUpcomingCelebrations,
  getWeekday,
} from "@/utils/upcoming-celebrations";

// The next Mass at the Matriz, set like the front of a parish bulletin: one
// day and one time, read from the clock in the parish time zone. The full
// timetable lives on the schedule page.
export function NextMass() {
  const { t } = useTranslation("common");
  const { locale } = useRouter();
  const intlLocale = toIntlLocale(locale);
  const now = useNow();
  const [next] = now
    ? getUpcomingCelebrations(now, celebrations, { limit: 1 })
    : [];

  const day = next
    ? next.daysAhead === 0
      ? t("upcoming.today")
      : next.daysAhead === 1
        ? t("upcoming.tomorrow")
        : capitalizeFirst(formatWeekday(getWeekday(next.date), intlLocale))
    : "";

  return (
    <Box
      as="section"
      className="bulletin"
      aria-labelledby="next-mass-title"
      data-testid="next-mass"
    >
      <Text as="h2" id="next-mass-title" className="bulletin__rubric">
        {t("board.title")}
      </Text>

      <Text
        className="bulletin__when"
        aria-live="polite"
        data-testid="next-mass-when"
      >
        {next ? (
          <>
            <span>{day},</span>{" "}
            <span>
              {t("upcoming.at")}{" "}
              {formatSpokenTime(next.celebration.time, intlLocale)}
            </span>
          </>
        ) : (
          " "
        )}
      </Text>

      <Text className="bulletin__date" data-testid="next-mass-date">
        {next
          ? capitalizeFirst(formatCalendarDate(next.date, intlLocale))
          : " "}
      </Text>

      <Text className="bulletin__what" data-testid="next-mass-what">
        {next
          ? t("board.where", {
              title: t(`celebrations.${next.celebration.id}.title`),
            })
          : " "}
      </Text>

      <Link asChild className="bulletin__more">
        <NextLink href={routes.schedule}>{t("board.action")}</NextLink>
      </Link>
    </Box>
  );
}
