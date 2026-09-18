import Link from "next/link";
import { company } from "@/data/company";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";

export function UtilityBar() {
  return (
    <div className="hidden border-b border-border/80 bg-primary text-primary-foreground md:block">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-2 text-[11px] tracking-[0.16em] uppercase lg:px-8">
        <p className="text-primary-foreground/80">
          {company.address.city}, {company.address.state}
        </p>
        <p>Complimentary shipping over ${FREE_SHIPPING_THRESHOLD}</p>
        <a
          href={`mailto:${company.email}`}
          className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
        >
          {company.email}
        </a>
      </div>
    </div>
  );
}
