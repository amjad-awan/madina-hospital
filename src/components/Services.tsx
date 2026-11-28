"use client";

import {
  Activity,
  FlaskConical,
  HeartPulse,
  Pill,
  ScanLine,
  Scissors,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { facilities } from "@/data/site";
import { Section } from "./ui";

const icons: Record<string, LucideIcon> = {
  ecg: Activity,
  echo: HeartPulse,
  ultrasound: ScanLine,
  lab: FlaskConical,
  pharmacy: Pill,
  surgery: Scissors,
};

const heading: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 90, damping: 16 } },
};

export default function Services() {
  const reduce = useReducedMotion();
  const start = reduce ? "show" : "hidden";

  return (
    <Section id="services">
      <motion.div
        className="mx-auto mb-12 max-w-xl text-center"
        variants={heading}
        initial={start}
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        <h2 className="text-2xl font-extrabold uppercase tracking-wide text-ink md:text-3xl">
          Medical <span className="text-primary">Service</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          Tests, scans and medicines are in the same building as your doctor.
        </p>
      </motion.div>

      <motion.div
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        variants={grid}
        initial={start}
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        {facilities.map((f) => {
          const Icon = icons[f.icon] ?? Activity;
          const href = (f as { href?: string }).href || "#appointment";

          return (
            <motion.article
              key={f.title}
              variants={card}
              whileHover={reduce ? undefined : { y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group flex items-start gap-4 border border-slate-200/90 bg-white p-6 transition-shadow duration-200 hover:shadow-md"
            >
              <motion.span
                whileHover={reduce ? undefined : { rotate: 360, scale: 1.08 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-sm"
              >
                <Icon className="h-5 w-5 stroke-[1.8]" />
              </motion.span>

              <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold text-ink">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{f.text}</p>
                <a
                  href={href}
                  className="mt-3 inline-block text-xs font-medium text-primary hover:text-primary-dark hover:underline"
                >
                  Read More
                </a>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
}