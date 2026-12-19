import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  Heading,
  Text,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { useTranslation } from "next-i18next";
import { Reveal } from "@/components/shared/reveal";
import { type CommunityKind, communities } from "@/content/communities";
import { type MinistryGroup, ministries } from "@/content/ministries";
import { routes } from "@/content/routes";

const KINDS: CommunityKind[] = ["community", "neighborhood"];

function byKind(kind: CommunityKind) {
  return communities.filter((item) => item.kind === kind);
}

// The whole parish on one sheet: every community and every pastoral group by
// name, set as a printed roll instead of cards.
export function CommunitiesFeature() {
  const { t } = useTranslation("home");
  const groups = [...new Set(ministries.map((item) => item.group))];

  return (
    <Box
      as="section"
      py={{ base: "16", md: "28" }}
      bg="paper.subtle"
      data-testid="communities-feature"
    >
      <Container maxW="page" px={{ base: "5", md: "8" }}>
        <Grid
          templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
          gap={{ base: "16", lg: "20" }}
          alignItems="start"
        >
          <Reveal>
            <Text textStyle="eyebrow" color="brand.fg" mb="3">
              {t("community.eyebrow")}
            </Text>
            <Heading
              as="h2"
              textStyle="display"
              fontSize={{ base: "3xl", md: "5xl" }}
              textWrap="balance"
            >
              {t("community.title", { count: communities.length })}
            </Heading>
            <Text
              mt="5"
              fontSize={{ base: "md", md: "lg" }}
              color="ink.muted"
              maxW="prose"
            >
              {t("community.lead", {
                communities: byKind("community").length,
                neighborhoods: byKind("neighborhood").length,
              })}
            </Text>
            {KINDS.map((kind) => (
              <Box key={kind} mt="8">
                <Text as="h3" className="roll__heading">
                  {t(`community.kinds.${kind}`)}
                </Text>
                <Box as="ul" className="roll roll--columns">
                  {byKind(kind).map((community) => (
                    <li key={community.slug} data-testid="community-roll-item">
                      <span>{community.name}</span>
                      {community.arrival ? (
                        <span className="roll__year">
                          {community.arrival.year}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </Box>
              </Box>
            ))}
            <Text mt="4" fontSize="sm" color="ink.subtle" fontStyle="italic">
              {t("community.yearNote")}
            </Text>
            <Button asChild variant="ink" mt="8">
              <NextLink href={routes.communities}>
                {t("community.communitiesAction")}
              </NextLink>
            </Button>
          </Reveal>

          <Reveal delay={1}>
            <Text textStyle="eyebrow" color="brand.fg" mb="3">
              {t("ministries.eyebrow")}
            </Text>
            <Heading
              as="h2"
              textStyle="display"
              fontSize={{ base: "3xl", md: "5xl" }}
              textWrap="balance"
            >
              {t("ministries.title", { count: ministries.length })}
            </Heading>
            <Text
              mt="5"
              fontSize={{ base: "md", md: "lg" }}
              color="ink.muted"
              maxW="prose"
            >
              {t("ministries.lead")}
            </Text>
            <Flex direction="column" gap="6" mt="8">
              {groups.map((group: MinistryGroup) => (
                <Box key={group} data-testid="ministry-roll-group">
                  <Text as="h3" className="roll__heading">
                    {t(`ministries:groups.${group}.title`)}
                  </Text>
                  <Text className="roll__line">
                    {ministries
                      .filter((item) => item.group === group)
                      .map((item) => t(`ministries:items.${item.slug}.title`))
                      .join(", ")}
                    .
                  </Text>
                </Box>
              ))}
            </Flex>
            <Button asChild variant="ink" mt="8">
              <NextLink href={routes.ministries}>
                {t("community.ministriesAction")}
              </NextLink>
            </Button>
          </Reveal>
        </Grid>
      </Container>
    </Box>
  );
}
