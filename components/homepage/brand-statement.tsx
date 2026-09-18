"use client";

import { motion } from "framer-motion";
import { brandStatement } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function BrandStatement() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[11px] uppercase tracking-[0.32em] text-muted-foreground">{brandStatement.kicker}</p>
          <h2 className="mt-5 font-serif text-3xl font-medium leading-tight md:text-5xl">
            {brandStatement.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {brandStatement.body}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
