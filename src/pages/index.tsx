import { useTranslation } from "next-i18next";
import { CommunitiesFeature } from "@/components/home/communities-feature";
import { ContactFeature } from "@/components/home/contact-feature";
import { HistoryFeature } from "@/components/home/history-feature";
import { HomeHero } from "@/components/home/home-hero";
import { ParishLifeGallery } from "@/components/home/parish-life-gallery";
import { ParishMural } from "@/components/home/parish-mural";
import { PatronFeature } from "@/components/home/patron-feature";
import { QuickActions } from "@/components/home/quick-actions";
import { Seo } from "@/components/shared/seo";
import { VisitSection } from "@/components/shared/visit-section";
import { parish } from "@/content/parish";
import { SITE_URL } from "@/lib/site";
import { withTranslations } from "@/lib/static-translations";

export default function HomePage() {
  const { t } = useTranslation("home");

  return (
    <>
      <Seo
        description={t("seo.description")}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Church",
          name: parish.name,
          url: SITE_URL,
          telephone: parish.contact.phone,
          email: parish.contact.email,
          image: `${SITE_URL}/images/church/facade-banner-1.jpg`,
          address: {
            "@type": "PostalAddress",
            streetAddress: parish.address.street,
            addressLocality: parish.address.city,
            addressRegion: parish.state,
            postalCode: parish.address.zipCode,
            addressCountry: "BR",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: parish.coordinates.latitude,
            longitude: parish.coordinates.longitude,
          },
          sameAs: [parish.social.instagram, parish.social.youtube],
        }}
      />
      <HomeHero />
      <ParishMural />
      <QuickActions />
      <PatronFeature />
      <HistoryFeature />
      <CommunitiesFeature />
      <ParishLifeGallery />
      <ContactFeature />
      <VisitSection />
    </>
  );
}

export const getStaticProps = withTranslations(["home", "ministries"]);
