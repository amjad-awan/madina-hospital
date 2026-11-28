"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";

const BG_IMAGE =
  "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1920&q=80";

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Ayesha Tariq",
    role: "Patient · Chest & Allergy Care",
    quote:
      "Clear diagnosis and very attentive care. Having the lab and pharmacy right there saved our family an extra trip.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "t2",
    name: "Bilal Mahmood",
    role: "Patient · Cardiology & ECG",
    quote:
      "Appointment timing was respected and the doctor explained every report calmly. Very reassuring experience.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "t3",
    name: "Sana Raza",
    role: "Parent · Pediatric Consultation",
    quote:
      "Gentle and thorough with children. The staff guided us smoothly from check-in to follow-up instructions.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "t4",
    name: "Kamran Siddiqui",
    role: "Patient · Gastroenterology & Ultrasound",
    quote:
      "Well-organized clinic with helpful staff and timely ultrasound and test support under one roof.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "t5",
    name: "Hina Khalid",
    role: "Patient · Dermatology Care",
    quote:
      "Practical treatment plan with clear guidance on skincare and follow-ups. Clean and welcoming environment.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "t6",
    name: "Usman Farooq",
    role: "Patient · Orthopedic Consultation",
    quote:
      "Straightforward advice and focused care for joint pain. Easy booking and prompt response from the desk.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80",
  },
];

const PAGE_SIZE = 3;
const AUTO_SLIDE_MS = 5000;

export default function Testimonials() {
  const totalPages = Math.ceil(TESTIMONIALS.length / PAGE_SIZE);
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || totalPages <= 1) return;
    const timer = window.setInterval(() => {
      setPage((prev) => (prev + 1) % totalPages);
    }, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [paused, totalPages]);

  const start = page * PAGE_SIZE;
  const visibleItems = TESTIMONIALS.slice(start, start + PAGE_SIZE);

  return (
    <section
      id="testimonials"
      className="relative isolate overflow-hidden bg-slate-50 py-16 md:py-24"
    >
      {/* Faded Medical Background Photo */}
      <img
        src={BG_IMAGE}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/75 via-white/55 to-white/85"
      />

      <div
        className="relative mx-auto max-w-6xl px-5"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto mb-16 max-w-xl text-center"
        >
          <h2 className="text-2xl font-extrabold uppercase tracking-wide text-ink md:text-3xl">
            Testi<span className="text-primary">monials</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            What patients and families share about their visits, diagnostics, and
            specialist consultations.
          </p>
        </motion.div>

        {/* Animated 3-Card Row */}
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="grid gap-6 pt-8 md:grid-cols-3"
          >
            {visibleItems.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                whileHover={{ y: -4 }}
                className="relative flex flex-col items-center rounded border border-slate-200/80 bg-white/95 px-6 pb-8 pt-14 text-center shadow-sm transition-shadow hover:shadow-lg"
              >
                {/* Overlapping Circular Portrait */}
                <div className="absolute -top-9 left-1/2 h-18 w-18 -translate-x-1/2 overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-md">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* 5-Star Row */}
                <div
                  className="flex items-center justify-center gap-0.5 text-primary"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < item.rating
                          ? "fill-primary text-primary"
                          : "text-slate-300"
                      }`}
                    />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="mt-4 text-xs leading-relaxed text-slate-500 md:text-sm">
                  &ldquo;{item.quote}&rdquo;
                </p>

                {/* Author Name & Subtitle */}
                <div className="mt-auto pt-5">
                  <h3 className="text-sm font-bold text-ink">{item.name}</h3>
                  <p className="mt-0.5 text-xs italic text-slate-500">
                    {item.role}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Pagination Dots */}
        <div
          className="mt-10 flex items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Testimonial pages"
        >
          {Array.from({ length: totalPages }).map((_, idx) => {
            const active = idx === page;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show testimonials page ${idx + 1}`}
                onClick={() => setPage(idx)}
                className="relative flex h-4 w-4 cursor-pointer items-center justify-center focus:outline-none"
              >
                {active ? (
                  <motion.span
                    layoutId="activeTestimonialDot"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="h-3 w-3 rounded-full border-2 border-ink bg-primary"
                  />
                ) : (
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 transition-colors hover:bg-primary/60" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}