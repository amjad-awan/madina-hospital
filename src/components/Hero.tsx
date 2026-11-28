"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { hero } from "@/data/site";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1920&q=80";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.3 } },
};

const item: Variants = {
  hidden: { opacity: 0, x: 60 },
  show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 90, damping: 16 } },
};

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[500px] items-center overflow-hidden bg-slate-100 md:min-h-[600px]"
    >
      {/* Background: slow zoom-out on load */}
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-cover bg-left"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        initial={{ scale: reduce ? 1 : 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 6, ease: "easeOut" }}
      />

      {/* Light right-side fade */}
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/65 to-white/95"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      />

      <div className="relative mx-auto flex w-full max-w-6xl justify-end px-5 py-16 md:py-24">
        <motion.div
          className="flex max-w-xl flex-col items-start gap-3 md:items-end md:text-right"
          variants={container}
          initial={reduce ? "show" : "hidden"}
          animate="show"
        >
          {/* Top blue pill */}
          <motion.div
            variants={item}
            className="rounded-full bg-primary px-7 py-3 text-base font-semibold uppercase tracking-wide text-white shadow-sm md:text-xl"
          >
            We provide the best medical services
          </motion.div>

          {/* Middle dark pill */}
          <motion.h1
            variants={item}
            className="rounded-full bg-ink px-7 py-2.5 text-sm font-medium uppercase tracking-wider !text-white shadow-sm md:text-base"
          >
            {hero.title || "Offering the best medical service"}
          </motion.h1>

          {/* CTA pill */}
          <motion.div variants={item} className="mt-2 flex flex-wrap gap-3">
            <motion.a
              href={hero.primaryCta.href}
              initial="rest"
              whileHover="hover"
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-primary-dark"
            >
              <span>{hero.primaryCta.label || "Check our services"}</span>
              <span className="flex h-4 w-4 items-center justify-center overflow-hidden rounded-full bg-white text-primary">
                <motion.span
                  variants={{ rest: { x: 0 }, hover: { x: 3 } }}
                  transition={{ type: "spring", stiffness: 400, damping: 14 }}
                  className="flex"
                >
                  <ArrowRight className="h-3 w-3 stroke-[3]" />
                </motion.span>
              </span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}