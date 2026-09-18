import { HeroBanner } from "@/components/homepage/hero-banner";
import { BrandStatement } from "@/components/homepage/brand-statement";
import { CuratedCollections } from "@/components/homepage/curated-collections";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { EditorialFeature } from "@/components/homepage/editorial-feature";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { MikrusEdit } from "@/components/homepage/mikrus-edit";
import { HomeObjectsFeature } from "@/components/homepage/home-objects-feature";
import { EverydayPersonalFeature } from "@/components/homepage/everyday-personal-feature";
import { BestSellers } from "@/components/homepage/best-sellers";
import { SecondaryCampaign } from "@/components/homepage/secondary-campaign";
import { PromotionalStrip } from "@/components/homepage/promotional-strip";
import { BrandPhilosophy } from "@/components/homepage/brand-philosophy";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <BrandStatement />
      <CuratedCollections />
      <FeaturedCollection />
      <EditorialFeature />
      <NewArrivals />
      <MikrusEdit />
      <HomeObjectsFeature />
      <EverydayPersonalFeature />
      <BestSellers />
      <SecondaryCampaign />
      <PromotionalStrip />
      <BrandPhilosophy />
      <Newsletter />
    </>
  );
}
