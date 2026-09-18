import Link from "next/link";
import { company } from "@/data/company";
import { footerLinks, paymentMethods } from "@/data/navigation";
import { BrandMark } from "@/components/navbar/brand-mark";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_repeat(4,1fr)]">
          <div>
            <BrandMark inverted className="items-start text-left" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
              {company.description}
            </p>
            <address className="mt-6 not-italic text-sm leading-relaxed text-primary-foreground/70">
              {company.name}
              <br />
              {company.address.street}
              <br />
              {company.address.city}, {company.address.state} {company.address.zip}
              <br />
              <a href={`mailto:${company.email}`} className="mt-2 inline-block hover:text-primary-foreground">
                {company.email}
              </a>
            </address>
          </div>

          <FooterColumn title="Shop" links={footerLinks.shop} />
          <FooterColumn title="Collections" links={footerLinks.collections} />
          <FooterColumn title="The Shop" links={footerLinks.company} />
          <div>
            <FooterColumn title="Account & Care" links={footerLinks.customerCare} />
            <div className="mt-8">
              <FooterColumn title="Legal" links={footerLinks.legal} />
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-primary-foreground/15">
        <Container className="flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <p className="text-xs tracking-wide text-primary-foreground/60">{company.copyright}</p>
          <div className="flex items-center gap-2 opacity-80">
            {paymentMethods.map((method) => (
              <span key={method.name} className="text-[10px] uppercase tracking-[0.14em] text-primary-foreground/70">
                {method.name}
              </span>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-primary-foreground/55">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
