"use client";

import Image from "next/image";
import Link from "next/link";
import { everydayPersonalFeature } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export function EverydayPersonalFeature() {
  const products = getProductsBySlugs(everydayPersonalFeature.productSlugs);

  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="grid gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center">
          <div className="relative aspect-[4/5] overflow-hidden bg-muted">
            <Image
              src={everydayPersonalFeature.image}
              alt={everydayPersonalFeature.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">{everydayPersonalFeature.kicker}</p>
            <h2 className="mt-4 font-serif text-3xl md:text-5xl">{everydayPersonalFeature.title}</h2>
            <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">{everydayPersonalFeature.body}</p>
            <Button asChild size="lg" className="mt-8">
              <Link href={everydayPersonalFeature.ctaLink}>{everydayPersonalFeature.ctaText}</Link>
            </Button>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
