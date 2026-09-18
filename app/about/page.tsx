import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${company.name}`}
        description={company.description}
        breadcrumbs={[{ label: "About Us" }]}
      />

      <Container className="pb-20">
        <div className="grid items-center gap-12 py-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden bg-muted">
            <Image src="/banners/about.jpg" alt={`About ${company.name}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="The shop">
            <p>
              MIKRUS ENTERPRISES LLC was founded as a quietly edited retailer for contemporary living —
              a Farmington shop for people who want fewer, better objects. We look first for usefulness,
              then for design, materials, and the way a piece will live in a real house.
            </p>
            <p className="mt-4">
              From {company.address.street} in {company.address.city}, {company.address.state}, we assemble
              an assortment across home, table, travel, work, and personal life. Technology is present,
              but never the point. The point is a calmer, more considered everyday.
            </p>
          </PageSection>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Usefulness", desc: "If it does not earn a place in a routine, it does not enter the shop." },
            { title: "Design", desc: "Form should be quiet, contemporary, and durable enough to disappear into a room." },
            { title: "Curation", desc: "Breadth without noise — enough to furnish a life, not a warehouse." },
            { title: "Correspondence", desc: "A small team, weekdays, answering as a shop rather than a call center." },
          ].map(({ title, desc }) => (
            <div key={title} className="border border-border bg-card p-6">
              <h3 className="font-serif text-2xl">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <PageSection title="From the house" className="mt-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 6).map((t) => (
              <div key={t.id} className="border border-border bg-card p-6">
                <StarRating rating={t.rating} showCount={false} size="md" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/shop">Explore the shop</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
