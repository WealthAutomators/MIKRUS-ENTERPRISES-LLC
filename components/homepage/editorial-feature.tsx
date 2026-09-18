"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { editorialFeature } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export function EditorialFeature() {
  const products = getProductsBySlugs(editorialFeature.productSlugs);

  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <motion.div
            className="relative aspect-[4/5] overflow-hidden bg-muted lg:col-span-7"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Image
              src={editorialFeature.image}
              alt={editorialFeature.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </motion.div>
          <div className="lg:col-span-5 lg:pt-8">
            <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">{editorialFeature.kicker}</p>
            <h2 className="mt-4 font-serif text-3xl md:text-5xl">{editorialFeature.title}</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">{editorialFeature.body}</p>
            <Button asChild size="lg" className="mt-8">
              <Link href={editorialFeature.ctaLink}>{editorialFeature.ctaText}</Link>
            </Button>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:grid-cols-1">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
