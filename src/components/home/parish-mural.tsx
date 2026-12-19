import { Box, Container, Grid, Heading, Text } from "@chakra-ui/react";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { Reveal } from "@/components/shared/reveal";
import { parish } from "@/content/parish";
import { useNow } from "@/hooks/use-now";
import { toIntlLocale } from "@/lib/i18n";
import { getParishAgenda } from "@/utils/parish-agenda";
import {
  formatCalendarDate,
  formatSpokenTime,
} from "@/utils/upcoming-celebrations";

type Notice = { title: string; text: string };

// Standing notices of the parish office on the left, the next dated
// celebrations on the right.
export function ParishMural() {
  const { t } = useTranslation("home");
  const { locale } = useRouter();
  const intlLocale = toIntlLocale(locale);
  const now = useNow();
  const agenda = now ? getParishAgenda(now) : [];
  const notices = t("mural.notices", {
    returnObjects: true,
    instagram: parish.social.instagramHandle,
    catechesis: parish.contact.catechesisWhatsapp,
  }) as Notice[];

  return (
    <Box
      as="section"
      py={{ base: "14", md: "24" }}
      bg="paper.subtle"
      data-testid="parish-mural"
    >
      <Container maxW="page" px={{ base: "5", md: "8" }}>
        <Grid
          templateColumns={{ base: "1fr", lg: "1.15fr 1fr" }}
          gap={{ base: "14", lg: "20" }}
        >
          <Reveal>
            <Heading
              as="h2"
              textStyle="display"
              fontSize={{ base: "3xl", md: "5xl" }}
              mb={{ base: "6", md: "8" }}
            >
              {t("mural.noticesTitle")}
            </Heading>
            <Box className="notice-board">
              {notices.map((notice) => (
                <Box
                  as="article"
                  key={notice.title}
                  className="notice"
                  data-testid="parish-notice"
                >
                  <Text as="h3" className="notice__title">
                    {notice.title}
                  </Text>
                  <Text className="notice__text">{notice.text}</Text>
                </Box>
              ))}
            </Box>
          </Reveal>

          <Reveal delay={1}>
            <Heading
              as="h2"
              textStyle="display"
              fontSize={{ base: "3xl", md: "5xl" }}
              mb={{ base: "6", md: "8" }}
            >
              {t("mural.agendaTitle")}
            </Heading>
            <Box
              as="ol"
              className="agenda"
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
