import {
  Box,
  Button,
  Container,
  Grid,
  Heading,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useTranslation } from "next-i18next";
import {
  LuMapPin,
  LuMessageCircle,
  LuNavigation,
  LuPhone,
} from "react-icons/lu";
import { BackgroundVideo } from "@/components/shared/background-video";
import { Reveal } from "@/components/shared/reveal";
import { parish } from "@/content/parish";
import { backgroundVideos } from "@/content/videos";
import {
  toMapsLink,
  toPhoneLink,
  toWazeLink,
  toWhatsappLink,
} from "@/utils/contact-links";

export function VisitSection() {
  const { t } = useTranslation("common");
  const { latitude, longitude } = parish.coordinates;

  return (
    <Box as="section" py={{ base: "16", md: "24" }} data-testid="visit-section">
      <Container maxW="page" px={{ base: "5", md: "8" }}>
        <Grid
          templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
          gap={{ base: "4", lg: "6" }}
          alignItems="stretch"
        >
          <Reveal>
            <Grid
              templateColumns="1fr"
              gap="8"
              h="full"
              bg="brand.emphasized"
              color="white"
              rounded="card"
              p={{ base: "7", md: "12" }}
              position="relative"
              overflow="hidden"
              alignContent="space-between"
            >
              <BackgroundVideo
                video={backgroundVideos.visit}
                sizes="(min-width: 62em) 38rem, 100vw"
              />
              <Box
                aria-hidden="true"
                position="absolute"
                inset="0"
                bg="rgba(96,24,17,0.86)"
              />
              <Stack gap="5" position="relative">
                <Text textStyle="eyebrow" color="accent.onDark">
                  {t("visit.eyebrow")}
                </Text>
                <Heading
                  as="h2"
                  textStyle="display"
                  fontSize={{ base: "3xl", md: "4xl" }}
                  textWrap="balance"
                >
                  {t("visit.title")}
                </Heading>
                <Stack gap="1" color="whiteAlpha.900">
                  <Text display="flex" gap="2" alignItems="flex-start">
                    <Box as="span" mt="1" flexShrink="0">
                      <LuMapPin aria-hidden="true" />
                    </Box>
                    <span>
                      {parish.address.street}, {parish.address.district},{" "}
                      {parish.address.city}/{parish.state}
                    </span>
                  </Text>
                </Stack>
              </Stack>
              <Stack gap="3" justify="center" position="relative">
                <Button
                  asChild
                  variant="light"
                  size="lg"
                  justifyContent="space-between"
                >
                  <a
                    href={toMapsLink(latitude, longitude)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("visit.googleMaps")}
                    <LuMapPin aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="light"
                  size="lg"
                  justifyContent="space-between"
                >
                  <a
                    href={toWazeLink(latitude, longitude)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("visit.waze")}
                    <LuNavigation aria-hidden="true" />
                  </a>
                </Button>
                <Grid templateColumns="1fr 1fr" gap="3">
                  <Button asChild variant="ink" size="lg">
                    <a
                      href={toWhatsappLink(parish.contact.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <LuMessageCircle aria-hidden="true" />
                      WhatsApp
                    </a>
                  </Button>
                  <Button asChild variant="ink" size="lg">
                    <a href={toPhoneLink(parish.contact.phone)}>
                      <LuPhone aria-hidden="true" />
                      {t("visit.call")}
                    </a>
                  </Button>
                </Grid>
              </Stack>
            </Grid>
          </Reveal>
          <Reveal delay={1} minH={{ base: "20rem", lg: "28rem" }}>
            <iframe
              className="map-frame"
              title={t("visit.mapTitle")}
              src={`https://www.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              data-testid="visit-map"
            />
          </Reveal>
        </Grid>
      </Container>
    </Box>
  );
}
