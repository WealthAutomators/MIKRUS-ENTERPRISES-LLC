"use client";

import Image from "next/image";
import Link from "next/link";
import { homeObjectsFeature } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

export function HomeObjectsFeature() {
  const products = getProductsBySlugs(homeObjectsFeature.productSlugs);

  return (
    <section className="bg-muted/40 py-20 md:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">{homeObjectsFeature.kicker}</p>
            <h2 className="mt-4 font-serif text-3xl md:text-5xl">{homeObjectsFeature.title}</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">{homeObjectsFeature.body}</p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {homeObjectsFeature.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[11px] uppercase tracking-[0.18em] text-foreground/80 hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden bg-muted">
            <Image
              src={homeObjectsFeature.image}
              alt={homeObjectsFeature.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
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
