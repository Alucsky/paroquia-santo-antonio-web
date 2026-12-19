import { Box, Button, Container, Grid, Heading, Text } from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import { useTranslation } from "next-i18next";
import { Reveal } from "@/components/shared/reveal";
import { churchImages } from "@/content/gallery";
import { routes } from "@/content/routes";

type Milestone = { year: string; text: string };

export function HistoryFeature() {
  const { t } = useTranslation("home");
  const milestones = t("history.milestones", {
    returnObjects: true,
  }) as Milestone[];

  return (
    <Box
      as="section"
      py={{ base: "16", md: "28" }}
      data-testid="history-feature"
    >
      <Container maxW="page" px={{ base: "5", md: "8" }}>
        <Grid
          templateColumns={{ base: "1fr", lg: "1fr 1.1fr" }}
          gap={{ base: "10", lg: "20" }}
          alignItems="start"
        >
          <Reveal variant="zoom">
            <Box className="photo-frame">
              <Image
                src={churchImages.altar.src}
                alt={t("history.imageAlt")}
                width={churchImages.altar.width}
                height={churchImages.altar.height}
                sizes="(min-width: 62em) 34rem, 100vw"
                style={{ width: "100%", height: "auto" }}
              />
            </Box>
            <Box
              className="photo-frame photo-frame--inset"
              display={{ base: "none", md: "block" }}
            >
              <Image
                src={churchImages.feast.src}
                alt={t("history.feastAlt")}
                width={churchImages.feast.width}
                height={churchImages.feast.height}
                sizes="16rem"
                style={{ width: "100%", height: "auto" }}
              />
            </Box>
          </Reveal>

          <Reveal delay={1}>
            <Text textStyle="eyebrow" color="brand.fg" mb="3">
              {t("history.eyebrow")}
            </Text>
            <Heading
              as="h2"
              textStyle="display"
              fontSize={{ base: "3xl", md: "5xl" }}
              textWrap="balance"
            >
              {t("history.title")}
            </Heading>
            <Text
              mt="5"
              fontSize={{ base: "md", md: "lg" }}
              color="ink.muted"
              maxW="prose"
            >
              {t("history.lead")}
            </Text>
            <Box as="ol" className="timeline" mt="8">
              {milestones.map((milestone) => (
                <li key={milestone.year} data-testid="history-milestone">
                  <span className="timeline__year">{milestone.year}</span>
                  <span>{milestone.text}</span>
                </li>
              ))}
            </Box>
            <Text mt="5" fontSize="sm" color="ink.subtle" fontStyle="italic">
              {t("history.source")}
            </Text>
            <Button asChild variant="outline" mt="8">
              <NextLink href={routes.parish}>{t("history.action")}</NextLink>
            </Button>
          </Reveal>
        </Grid>
      </Container>
    </Box>
  );
}
