"use client";

import { mikrusEditSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

const captions = [
  "The bed, settled.",
  "A plate that holds a table.",
  "An instrument for thinking.",
  "The bag by the door.",
  "A quieter scent.",
  "Time, kept analog.",
];

export function MikrusEdit() {
  const products = getProductsBySlugs(mikrusEditSlugs);

  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">Signature selection</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl">The Mikrus Edit</h2>
          <p className="mt-5 text-muted-foreground">
            Six pieces that represent the shop’s point of view: usefulness, design, quality, and everyday relevance. If you want to understand MIKRUS, start here.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <div key={product.id}>
              <p className="mb-3 font-serif text-lg italic text-muted-foreground">{captions[index]}</p>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
