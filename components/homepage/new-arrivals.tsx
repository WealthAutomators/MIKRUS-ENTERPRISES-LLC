"use client";

import { homepageNewArrivalSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";

export function NewArrivals() {
  const products = getProductsBySlugs(homepageNewArrivalSlugs);

  return (
    <section className="border-y border-border bg-ivory py-20 md:py-24">
      <Container>
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">Just in</p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl">New arrivals</h2>
          </div>
          <Link href="/new-arrivals" className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground">
            View all
          </Link>
        </div>
        <div className="-mx-4 flex gap-5 overflow-x-auto px-4 pb-4 snap-x snap-mandatory md:gap-6">
          {products.map((product) => (
            <div key={product.id} className="w-[70%] shrink-0 snap-start sm:w-[45%] md:w-[32%] lg:w-[23%]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
