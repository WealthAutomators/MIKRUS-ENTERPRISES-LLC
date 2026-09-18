"use client";

import Image from "next/image";
import Link from "next/link";
import { secondaryCampaign } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";

export function SecondaryCampaign() {
  const products = getProductsBySlugs(secondaryCampaign.productSlugs);

  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-muted">
      <Image
        src={secondaryCampaign.image}
        alt={secondaryCampaign.title}
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-foreground/35" />
      <div className="relative mx-auto flex min-h-[70vh] max-w-[1440px] flex-col justify-between gap-10 px-5 py-16 md:px-12 lg:px-16">
        <div className="max-w-xl text-ivory">
          <p className="text-[11px] uppercase tracking-[0.32em] text-ivory/75">{secondaryCampaign.kicker}</p>
          <h2 className="mt-4 font-serif text-4xl md:text-6xl">{secondaryCampaign.title}</h2>
          <p className="mt-4 max-w-md text-ivory/85">{secondaryCampaign.body}</p>
          <Button asChild size="lg" className="mt-8 bg-ivory text-foreground hover:bg-stone">
            <Link href={secondaryCampaign.ctaLink}>{secondaryCampaign.ctaText}</Link>
          </Button>
        </div>
        <div className="grid max-w-4xl gap-3 sm:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              className="flex items-center gap-3 border border-ivory/20 bg-ivory/95 p-3 text-foreground backdrop-blur-sm transition-transform hover:-translate-y-0.5"
            >
              <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-muted">
                <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="56px" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm">{product.name}</p>
                <p className="text-xs text-muted-foreground">{formatPrice(product.salePrice ?? product.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
