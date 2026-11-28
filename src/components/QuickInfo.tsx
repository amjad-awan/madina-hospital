"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { clinic, doctors } from "@/data/site";

const FALLBACK_PORTRAITS = [
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
  "https://plus.unsplash.com/premium_photo-1658506671316-0b293df7c72b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
];

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 16 } },
};

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } },
};

const row: Variants = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export default function QuickInfo() {
  const reduce = useReducedMotion();
  const featured = [doctors[0], doctors[4]];
  const rows = [
    { d: "Mon – Sat", t: "Radiology & Specialists" },
    { d: "Tuesday", t: "10:00 AM – 03:00 PM" },
    { d: "Wednesday", t: "02:00 PM – 05:00 PM" },
    { d: "Sunday", t: "09:00 AM – 07:00 PM" },
  ];

  return (
    <section className="relative z-10 -mt-10 pb-8">
      <motion.div
        className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-3"
        variants={grid}
        initial={reduce ? "show" : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Opening hours */}
        <motion.div
          variants={card}
          className="flex flex-col justify-between overflow-hidden rounded-xl bg-slate-50 shadow-lg"
        >
          <div className="p-7 pb-5">
            <h3 className="text-lg font-bold uppercase tracking-wide text-ink">
              Opening <span className="font-normal text-primary">Hours</span>
            </h3>
            <motion.div
              className="mt-2 h-0.5 origin-left bg-primary"
              variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { delay: 0.3, duration: 0.5 } } }}
              style={{ width: 40 }}
            />

            <motion.ul className="mt-5 divide-y divide-slate-200/80 text-sm" variants={list}>
              {rows.map((r) => (
                <motion.li
                  key={r.d}
                  variants={row}
                  className="flex items-center justify-between py-3 text-slate-600 first:pt-1 last:pb-1"
                >
                  <span className="font-medium text-ink">{r.d}</span>
                  <span>{r.t}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <div className="bg-primary px-7 py-5 text-white">
            <p className="text-sm">
              Call Us <strong className="font-bold text-ink">{clinic.contacts[0].phone}</strong> For Emergency
            </p>
            <motion.a
              href="#appointment"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="mt-3.5 inline-block rounded-full bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-primary shadow-sm"
            >
              Appointment Now
            </motion.a>
          </div>
        </motion.div>

        {/* Featured doctors */}
        {featured.map((d, idx) => {
          const photoUrl = (d as { image?: string }).image || FALLBACK_PORTRAITS[idx];

          return (
            <motion.a
              key={d.id}
              href="#doctors"
              variants={card}
              initial="rest"
              className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-xl bg-slate-100 shadow-lg"
            >
              <img
                src={photoUrl}
                alt={d.name}
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="relative z-10 translate-y-2 bg-primary/90 px-7 py-5 text-white backdrop-blur-[1px] transition-all duration-300 group-hover:translate-y-0 group-hover:bg-primary">
                <h3 className="text-xl font-bold leading-snug !text-white">{d.name}</h3>
                <p className="mt-0.5 text-sm text-white/95">{d.specialty}</p>
              </div>
            </motion.a>
          );
        })}
      </motion.div>
    </section>
  );
}