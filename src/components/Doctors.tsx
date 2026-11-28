"use client";

import { Phone } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { doctors } from "@/data/site";
import { Section } from "./ui";

const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
];

const heading: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 44 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 85, damping: 16, when: "beforeChildren" },
  },
};

const photo: Variants = {
  hidden: { scale: 1.15 },
  show: { scale: 1, transition: { duration: 1.1, ease: "easeOut" } },
};

const badge: Variants = {
  hidden: { opacity: 0, scale: 0, rotate: -90 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 260, damping: 15, delay: 0.25 },
  },
};

const body: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.2, ease: "easeOut" } },
};

export default function Doctors() {
  const reduce = useReducedMotion();
  const start = reduce ? "show" : "hidden";

  return (
    <Section id="doctors">
      <motion.div
        className="mx-auto mb-12 max-w-xl text-center"
        variants={heading}
        initial={start}
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        <h2 className="text-2xl font-extrabold uppercase tracking-wide text-ink md:text-3xl">
          Meet Our <span className="text-primary">Doctors</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          Qualifications, what each doctor treats, and when to see them.
        </p>
      </motion.div>

      {/* items-start: opening one card's list doesn't stretch its neighbours */}
      <motion.div
        className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3"
        variants={grid}
        initial={start}
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {doctors.map((d, idx) => {
          const imgSrc =
            (d as { image?: string }).image || FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];

          return (
            <motion.article
              key={d.id}
              variants={card}
              whileHover={reduce ? undefined : { y: -6 }}
              className="group flex flex-col overflow-hidden border border-slate-200/90 bg-white transition-shadow duration-200 hover:shadow-lg"
            >
              {/* Photo + overlapping initials badge */}
              <div className="relative h-48 w-full bg-slate-100">
                <div className="h-full w-full overflow-hidden">
                  <motion.img
                    variants={photo}
                    src={imgSrc}
                    alt={d.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <motion.div
                  variants={badge}
                  aria-hidden
                  className="absolute -bottom-5 left-5 flex h-11 w-11 items-center justify-center bg-primary text-sm font-extrabold uppercase text-white shadow-sm"
                >
                  {d.name
                    .replace(/^Dr\.?\s+/i, "")
                    .split(" ")
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("")}
                </motion.div>
              </div>

              {/* Card body fades up after the photo */}
              <motion.div
                variants={body}
                className="flex flex-1 flex-col px-6 pb-6 pt-8 text-sm"
              >
                <h3 className="text-base font-bold leading-snug text-ink">{d.name}</h3>
                <p className="mt-0.5 text-xs font-semibold text-primary">{d.specialty}</p>

                <p className="mt-2.5 text-xs font-semibold text-slate-700">{d.schedule}</p>

                {d.note && (
                  <p className="mt-2 rounded bg-primary/10 px-2.5 py-1.5 text-xs font-medium text-ink">
                    {d.note}
                  </p>
                )}

                <ul className="mt-3 space-y-1 text-xs leading-relaxed text-slate-500">
                  {d.qualifications.slice(0, 3).map((q) => (
                    <li key={q} className="line-clamp-1">
                      • {q}
                    </li>
                  ))}
                </ul>

                {d.affiliations && (
                  <p className="mt-2 line-clamp-1 text-xs text-slate-400">{d.affiliations[0]}</p>
                )}

                <details className="mt-3 border-t border-slate-100 pt-2.5">
                  <summary className="cursor-pointer text-xs font-semibold text-primary hover:underline">
                    Treats {d.conditions.length} conditions
                  </summary>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {d.conditions.map((c) => (
                      <li
                        key={c}
                        className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] text-slate-600"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </details>

                <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                  <motion.a
                    href={`tel:${d.phones[0].replace(/-/g, "")}`}
                    whileHover={reduce ? undefined : { x: 3 }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary-dark hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{d.phones[0]}</span>
                  </motion.a>

                  <motion.a
                    href="#appointment"
                    whileHover={reduce ? undefined : { scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded bg-primary px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-primary-dark"
                  >
                    Book Now
                  </motion.a>
                </div>
              </motion.div>
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
}