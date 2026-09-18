"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { curatedCollections } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function CuratedCollections() {
  return (
    <section className="pb-20 md:pb-28">
      <Container>
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">Collections</p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl">An edited house</h2>
          </div>
          <Link href="/categories" className="hidden text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground sm:inline">
            All collections
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {curatedCollections.map((collection, index) => (
            <motion.div
              key={collection.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Link href={collection.href} className="group block">
                <div className={`relative overflow-hidden bg-muted ${index === 0 ? "aspect-[4/5] sm:aspect-[3/4]" : "aspect-[4/5]"}`}>
                  <Image
                    src={collection.image}
                    alt={collection.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                    <h3 className="font-serif text-3xl">{collection.title}</h3>
                    <p className="mt-1 text-sm text-ivory/80">{collection.caption}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
