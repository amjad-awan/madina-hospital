"use client";

import { Calendar, Clock, Stethoscope, UserCheck } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { doctors, weekDays } from "@/data/site";
import { Section } from "./ui";

const heading: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 85, damping: 16, when: "beforeChildren" },
  },
};

const rows: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const row: Variants = {
  hidden: { opacity: 0, x: -18 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const pill: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 260, damping: 18 } },
};

export default function Timetable() {
  const reduce = useReducedMotion();
  const start = reduce ? "show" : "hidden";

  return (
    <Section id="timetable" alt>
      <motion.div
        className="mx-auto mb-12 max-w-xl text-center"
        variants={heading}
        initial={start}
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        <h2 className="text-2xl font-extrabold uppercase tracking-wide text-ink md:text-3xl">
          Weekly <span className="text-primary">Timetable</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          Plan your visit around your consultant&apos;s day and clinic hours.
        </p>
      </motion.div>

      <motion.div
        className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-4"
        variants={grid}
        initial={start}
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {weekDays.map((day) => {
          const list = doctors.filter((d) => d.days.includes(day));
          const sorted = [...list].sort((a) => (a.id === "sadaf" ? 1 : -1));

          return (
            <motion.div
              key={day}
              variants={card}
              className="group break-inside-avoid overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm transition-[box-shadow,border-color] duration-300 hover:border-primary/40 hover:shadow-lg"
            >
              <div className="flex items-center justify-between bg-ink px-5 py-3.5 text-white transition-colors group-hover:bg-primary-dark">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary group-hover:text-white" />
                  <h3 className="text-sm font-bold uppercase tracking-wider !text-white">{day}</h3>
                </div>
                <motion.span
                  variants={pill}
                  className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white"
                >
                  {sorted.length} {sorted.length === 1 ? "Doctor" : "Doctors"}
                </motion.span>
              </div>

              {sorted.length > 0 ? (
                <motion.ul className="divide-y divide-slate-100" variants={rows}>
                  {sorted.map((d) => (
                    <motion.li
                      key={d.id}
                      variants={row}
                      className="flex flex-col gap-1.5 px-5 py-4 transition-colors hover:bg-primary-soft/40"
                    >
                      <div className="flex items-start gap-2">
                        <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="text-sm font-bold leading-snug text-ink">{d.name}</span>
                      </div>

                      <div className="flex items-center gap-2 pl-6 text-xs font-medium text-slate-600">
                        <Stethoscope className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span>{d.department}</span>
                      </div>

                      <div className="mt-1 flex items-center justify-between gap-2 pl-6">
                        <motion.span
                          variants={pill}
                          className="inline-flex items-center gap-1.5 rounded-md bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary-dark"
                        >
                          <Clock className="h-3.5 w-3.5 shrink-0" />
                          <span>{d.hours}</span>
                        </motion.span>

                        <motion.a
                          href="#appointment"
                          whileHover={reduce ? undefined : { x: 3 }}
                          className="text-xs font-semibold text-primary hover:text-primary-dark hover:underline"
                        >
                          Book
                        </motion.a>
                      </div>
                    </motion.li>
                  ))}
                </motion.ul>
              ) : (
                <div className="px-5 py-8 text-center text-xs text-slate-400">
                  No specialist scheduled
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}