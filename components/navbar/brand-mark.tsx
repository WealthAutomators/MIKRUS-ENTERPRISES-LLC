import Link from "next/link";
import { cn } from "@/lib/utils";
import { company } from "@/data/company";

interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
  compact?: boolean;
}

export function BrandMark({ className, inverted = false, compact = false }: BrandMarkProps) {
  return (
    <Link
      href="/"
      className={cn(
        "group flex flex-col items-center justify-center text-center focus-visible:outline-none",
        className
      )}
      aria-label={company.name}
    >
      <span
        className={cn(
          "font-serif tracking-[0.42em] leading-none",
          compact ? "text-xl md:text-2xl" : "text-2xl md:text-[1.85rem]",
          inverted ? "text-ivory" : "text-foreground"
        )}
      >
        MIKRUS
      </span>
      {!compact && (
        <span
          className={cn(
            "mt-1.5 text-[9px] font-medium uppercase tracking-[0.38em]",
            inverted ? "text-ivory/70" : "text-muted-foreground"
          )}
        >
          Enterprises LLC
        </span>
      )}
    </Link>
  );
}
