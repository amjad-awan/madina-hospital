"use client";

import { ArrowUpRight, Clock, Stethoscope } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { doctors } from "@/data/site";
import { Section } from "./ui";

const heading: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 85, damping: 16, when: "beforeChildren" },
  },
};

const bar: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

const chips: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } },
};

const chip: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 260, damping: 18 } },
};

export default function Departments() {
  const reduce = useReducedMotion();
  const start = reduce ? "show" : "hidden";
  const departments = doctors.filter((d) => d.id !== "sadaf");

  return (
    <Section id="departments" alt>
      <motion.div
        className="mx-auto mb-12 max-w-xl text-center"
        variants={heading}
        initial={start}
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        <h2 className="text-2xl font-extrabold uppercase tracking-wide text-ink md:text-3xl">
          We Are <span className="text-primary">Specialized In</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          Find the department that matches your problem and check consultant days.
        </p>
      </motion.div>

      <motion.div
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        variants={grid}
        initial={start}
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {departments.map((d) => {
          const extraCount = Math.max(0, d.conditions.length - 6);

          return (
            <motion.article
              key={d.id}
              variants={card}
              whileHover={reduce ? undefined : { y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white p-6 shadow-sm transition-[box-shadow,border-color] duration-300 hover:border-primary/40 hover:shadow-xl"
            >
              {/* Top accent bar draws in from the left */}
              <motion.div
                variants={bar}
                className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-primary to-primary-dark opacity-80 transition-opacity group-hover:opacity-100"
              />

              <div className="flex items-start justify-between gap-3">
                <motion.div
                  whileHover={reduce ? undefined : { rotate: [0, -10, 10, 0], scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary-dark transition-colors duration-300 group-hover:bg-primary group-hover:text-white"
                >
                  <Stethoscope className="h-5 w-5" />
                </motion.div>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold tracking-wide text-slate-600">
                  {d.conditions.length} conditions
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-bold leading-snug text-ink transition-colors group-hover:text-primary-dark">
                  {d.department}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary-dark">{d.name}</p>
              </div>

              {/* Condition chips pop in one by one */}
              <motion.ul className="mt-4 flex flex-wrap gap-1.5" variants={chips}>
                {d.conditions.slice(0, 6).map((c) => (
                  <motion.li
                    key={c}
                    variants={chip}
                    className="rounded-full border border-primary/15 bg-primary-soft/70 px-3 py-1 text-xs font-medium text-ink"
                  >
                    {c}
                  </motion.li>
                ))}
                {extraCount > 0 && (
                  <motion.li
                    variants={chip}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
                  >
                    +{extraCount} more
                  </motion.li>
                )}
              </motion.ul>

              {/* mt-auto pushes the footer to the bottom so all cards line up */}
              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <Clock className="h-4 w-4 shrink-0 text-primary" />
                    <span>{d.schedule}</span>
                  </div>

                  <motion.a
                    href="#appointment"
                    aria-label={`Book appointment for ${d.department}`}
                    whileHover={reduce ? undefined : { scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary-soft px-3 py-1.5 text-xs font-bold text-primary-dark transition-colors hover:bg-primary hover:text-white"
                  >
                    <span>Book</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </motion.a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
}