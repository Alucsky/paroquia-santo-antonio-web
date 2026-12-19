import { Box, Button, Container, Grid, Heading, Text } from "@chakra-ui/react";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { Reveal } from "@/components/shared/reveal";
import { officeHours, parish } from "@/content/parish";
import { toIntlLocale } from "@/lib/i18n";
import {
  toEmailLink,
  toPhoneLink,
  toWhatsappLink,
} from "@/utils/contact-links";
import {
  capitalizeFirst,
  formatTime,
  formatWeekday,
} from "@/utils/upcoming-celebrations";

const DESKS = ["secretary", "priests"] as const;

export function ContactFeature() {
  const { t } = useTranslation("home");
  const { t: common } = useTranslation("common");
  const { locale } = useRouter();
  const intlLocale = toIntlLocale(locale);

  const channels = [
    {
      key: "whatsapp",
      value: parish.contact.whatsapp,
      href: toWhatsappLink(parish.contact.whatsapp),
      external: true,
    },
    {
      key: "phone",
      value: parish.contact.phone,
      href: toPhoneLink(parish.contact.phone),
      external: false,
    },
    {
      key: "catechesis",
      value: parish.contact.catechesisWhatsapp,
      href: toWhatsappLink(parish.contact.catechesisWhatsapp),
      external: true,
    },
    {
      key: "email",
      value: parish.contact.email,
      href: toEmailLink(parish.contact.email),
      external: false,
    },
    {
      key: "instagram",
      value: parish.social.instagramHandle,
      href: parish.social.instagram,
      external: true,
    },
  ];

  const days = (weekdays: readonly number[]) =>
    weekdays.length === 1
      ? formatWeekday(weekdays[0], intlLocale)
      : common("officeHours.dayRange", {
          from: formatWeekday(weekdays[0], intlLocale),
          to: formatWeekday(weekdays[weekdays.length - 1], intlLocale),
        });

  return (
    <Box
      as="section"
      pt={{ base: "4", md: "6" }}
      pb={{ base: "16", md: "24" }}
      data-testid="contact-feature"
    >
      <Container maxW="page" px={{ base: "5", md: "8" }}>
        <Grid
          templateColumns={{ base: "1fr", lg: "1fr 1.1fr" }}
          gap={{ base: "12", lg: "20" }}
          alignItems="start"
        >
          <Reveal>
            <Text textStyle="eyebrow" color="brand.fg" mb="3">
              {t("contact.eyebrow")}
            </Text>
            <Heading
              as="h2"
              textStyle="display"
              fontSize={{ base: "3xl", md: "5xl" }}
              textWrap="balance"
            >
              {t("contact.title")}
            </Heading>
            <Text
              mt="5"
              fontSize={{ base: "md", md: "lg" }}
              color="ink.muted"
              maxW="prose"
            >
              {t("contact.lead")}
            </Text>
            <Button asChild size="lg" mt="8">
              <a
                href={toWhatsappLink(parish.contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("contact.action", { number: parish.contact.whatsapp })}
              </a>
            </Button>
            <Box className="desk-hours" mt="10">
              {DESKS.map((desk) => (
                <Box key={desk} data-testid="contact-desk">
                  <Text as="h3" className="roll__heading">
                    {common(`officeHours.${desk}`)}
                  </Text>
                  <Text className="roll__line">
                    {capitalizeFirst(days(officeHours[desk].weekdays))}
                    {", "}
                    {officeHours[desk].periods
                      .map((period) =>
                        common("officeHours.timeRange", {
                          from: formatTime(period.from, intlLocale),
                          to: formatTime(period.to, intlLocale),
                        }),
                      )
                      .join(common("upcoming.and"))}
                    .
                  </Text>
                </Box>
              ))}
            </Box>
          </Reveal>

          <Reveal delay={1}>
            <Box as="ul" className="roll roll--contact">
              {channels.map((channel) => (
                <li key={channel.key} data-testid="contact-channel">
                  <span>{t(`contact.channels.${channel.key}`)}</span>
                  <a
                    href={channel.href}
                    {...(channel.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {channel.value}
                  </a>
                </li>
              ))}
            </Box>
          </Reveal>
        </Grid>
      </Container>
    </Box>
  );
}
