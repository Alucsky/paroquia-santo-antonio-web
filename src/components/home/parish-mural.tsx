import { Box, Button, Container, Grid, Heading, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { Reveal } from "@/components/shared/reveal";
import { routes } from "@/content/routes";
import { useNow } from "@/hooks/use-now";
import { toIntlLocale } from "@/lib/i18n";
import { getParishAgenda } from "@/utils/parish-agenda";
import {
  formatCalendarDate,
  formatSpokenTime,
} from "@/utils/upcoming-celebrations";

// The next dated celebrations of the parish. Nothing here is typed by hand:
// the dates come from the monthly rules and the patron's days.
export function ParishMural() {
  const { t } = useTranslation("home");
  const { locale } = useRouter();
  const intlLocale = toIntlLocale(locale);
  const now = useNow();
  const agenda = now ? getParishAgenda(now) : [];

  return (
    <Box
      as="section"
      py={{ base: "14", md: "24" }}
      bg="paper.subtle"
      data-testid="parish-mural"
    >
      <Container maxW="page" px={{ base: "5", md: "8" }}>
        <Grid
          templateColumns={{ base: "1fr", lg: "1fr 1.9fr" }}
          gap={{ base: "8", lg: "16" }}
          alignItems="start"
        >
          <Reveal>
            <Heading
              as="h2"
              textStyle="display"
              fontSize={{ base: "3xl", md: "5xl" }}
            >
              {t("mural.agendaTitle")}
            </Heading>
            <Text
              mt="4"
              fontSize={{ base: "md", md: "lg" }}
              color="fg.muted"
              maxW="34ch"
            >
              {t("mural.agendaLead")}
            </Text>
            <Button asChild variant="outline" mt="6">
              <NextLink href={routes.schedule}>
                {t("mural.agendaAction")}
              </NextLink>
            </Button>
          </Reveal>

          <Reveal delay={1}>
            <Box
              as="ol"
              className="agenda agenda--columns"
              aria-live="polite"
              data-testid="parish-agenda"
            >
              {agenda.map((entry) => (
                <Box
                  as="li"
                  key={`${entry.id}-${entry.date.month}-${entry.date.day}`}
                  className="agenda__entry"
                  data-testid="parish-agenda-entry"
                >
                  <span className="agenda__day">{entry.date.day}</span>
                  <span className="agenda__month">
                    {formatCalendarDate(entry.date, intlLocale, {
                      month: "long",
                    })}
                    <span>
                      {formatCalendarDate(entry.date, intlLocale, {
                        weekday: "long",
                      })}
                    </span>
                  </span>
                  <span className="agenda__what">
                    <strong>{t(`mural.agenda.${entry.id}.title`)}</strong>
                    <span>
                      {entry.time
                        ? `${formatSpokenTime(entry.time, intlLocale)}. `
                        : ""}
                      {t(`mural.agenda.${entry.id}.note`)}
                    </span>
                  </span>
                </Box>
              ))}
            </Box>
          </Reveal>
        </Grid>
      </Container>
    </Box>
  );
}
