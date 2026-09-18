"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { brandPhilosophy } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function BrandPhilosophy() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">{brandPhilosophy.kicker}</p>
            <h2 className="mt-5 font-serif text-3xl md:text-5xl">{brandPhilosophy.title}</h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">{brandPhilosophy.body}</p>
          </motion.div>
          <div className="relative aspect-[4/5] overflow-hidden bg-muted lg:aspect-[5/6]">
            <Image
              src={brandPhilosophy.image}
              alt={brandPhilosophy.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
