import {
  Box,
  Button,
  Container,
  Grid,
  Heading,
  Stack,
  Text,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { useTranslation } from "next-i18next";
import type { CSSProperties } from "react";
import { LuMapPin } from "react-icons/lu";
import { WeekBoard } from "@/components/home/week-board";
import { BackgroundVideo } from "@/components/shared/background-video";
import { parish } from "@/content/parish";
import { routes } from "@/content/routes";
import { backgroundVideos } from "@/content/videos";
import { toMapsLink } from "@/utils/contact-links";

export function HomeHero() {
  const { t } = useTranslation("home");

  return (
    <Box
      as="section"
      position="relative"
      bg="ink.solid"
      data-testid="home-hero"
    >
      <Box position="absolute" inset="0" overflow="hidden">
        <BackgroundVideo
          video={backgroundVideos.hero}
          priority
          objectPosition="50% 40%"
        />
        <Box position="absolute" inset="0" bg="rgba(22,17,13,0.62)" />
      </Box>

      <Container maxW="page" px={{ base: "5", md: "8" }} position="relative">
        <Grid
          templateColumns={{ base: "1fr", lg: "1.1fr 1fr" }}
          gap={{ base: "8", lg: "16" }}
          alignItems={{ base: "start", lg: "end" }}
          minH={{ base: "calc(100svh - 4rem)", md: "auto" }}
          pt={{ base: "14", md: "24", lg: "28" }}
          pb={{ base: "24", md: "20" }}
        >
          <Stack gap={{ base: "5", md: "7" }} color="white">
            <Text
              textStyle="eyebrow"
              fontSize={{ base: "lg", md: "xl" }}
              color="accent.onDark"
              animation="rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both"
              data-intro-delay=""
              style={{ "--intro-delay": "1.1s" } as CSSProperties}
            >
              {t("hero.eyebrow", { year: parish.foundedYear })}
            </Text>
            <Heading
              as="h1"
              textStyle="display"
              fontSize={{ base: "5xl", sm: "6xl", md: "7xl" }}
              fontWeight="700"
              textWrap="balance"
              animation="rise 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both"
              data-intro-delay=""
              style={{ "--intro-delay": "1.18s" } as CSSProperties}
            >
              {t("hero.title")}
            </Heading>
            <Text
              fontSize={{ base: "md", md: "xl" }}
              color="whiteAlpha.800"
              maxW="xl"
              textWrap="pretty"
              animation="rise 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both"
              data-intro-delay=""
              style={{ "--intro-delay": "1.26s" } as CSSProperties}
            >
              {t("hero.lead")}
            </Text>
            <Stack
              direction={{ base: "column", sm: "row" }}
              gap="3"
              pt="2"
              animation="rise 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both"
              data-intro-delay=""
              style={{ "--intro-delay": "1.32s" } as CSSProperties}
            >
              <Button asChild size="lg" variant="solid">
                <NextLink href={routes.schedule}>
                  {t("hero.primaryAction")}
                </NextLink>
              </Button>
              <Button asChild size="lg" variant="light">
                <a
                  href={toMapsLink(
                    parish.coordinates.latitude,
                    parish.coordinates.longitude,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LuMapPin aria-hidden="true" />
                  {t("hero.secondaryAction")}
                </a>
              </Button>
            </Stack>
          </Stack>

          <Box
            animation="rise 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both"
            data-intro-delay=""
            style={{ "--intro-delay": "1.35s" } as CSSProperties}
          >
            <WeekBoard />
          </Box>
        </Grid>
      </Container>
    </Box>
  );
}
