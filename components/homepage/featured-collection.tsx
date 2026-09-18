"use client";

import { featuredCollection, homepageFeaturedSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";

export function FeaturedCollection() {
  const products = getProductsBySlugs(homepageFeaturedSlugs);
  const [hero, ...rest] = products;

  if (!hero) return null;

  return (
    <section className="bg-muted/40 py-20 md:py-28">
      <Container>
        <div className="mb-12 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">Featured collection</p>
          <h2 className="mt-3 font-serif text-3xl md:text-5xl">{featuredCollection.title}</h2>
          <p className="mt-4 text-muted-foreground">{featuredCollection.description}</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <ProductCard product={hero} />
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:col-span-5 lg:grid-cols-1">
            {rest.slice(0, 2).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
          {rest.slice(2).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10">
          <Link href="/categories/home" className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground">
            Continue through Home
          </Link>
        </div>
      </Container>
    </section>
  );
}
