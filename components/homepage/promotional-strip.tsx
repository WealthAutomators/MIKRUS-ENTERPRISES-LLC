import Link from "next/link";
import { promotionalStrip } from "@/data/homepage";

export function PromotionalStrip() {
  return (
    <div className="border-y border-border bg-muted/70">
      <Link
        href={promotionalStrip.href}
        className="block px-5 py-4 text-center text-[11px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground md:py-5"
      >
        {promotionalStrip.text}
      </Link>
    </div>
  );
}
