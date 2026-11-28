"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  type Variants,
} from "framer-motion";
import {
  Activity,
  Award,
  Clock,
  HeartPulse,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";
import { stats } from "@/data/site";

const STAT_ICONS: LucideIcon[] = [
  Stethoscope,
  Users,
  Activity,
  Clock,
  HeartPulse,
  Award,
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function AnimatedCounter({ value }: { value: string | number }) {
  const raw = String(value).trim();
  // Splits strings like "25+", "10,000+", "99.9%", or "7" into prefix, number, and suffix
  const match = raw.match(/^([^\d.-]*)([\d,]+(?:\.\d+)?)(.*)$/);

  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  const numericTarget = match ? parseFloat(match[2].replace(/,/g, "")) : 0;
  const hasCommas = match ? match[2].includes(",") : false;
  const decimals = match && match[2].includes(".") ? match[2].split(".")[1].length : 0;

  const motionVal = useMotionValue(0);
  const springVal = useSpring(motionVal, {
    stiffness: 85,
    damping: 20,
    mass: 0.8,
  });

  useEffect(() => {
    if (isInView && match) {
      motionVal.set(numericTarget);
    }
  }, [isInView, match, motionVal, numericTarget]);

  useEffect(() => {
    if (!match) return;
    const unsubscribe = springVal.on("change", (latest) => {
      if (!ref.current) return;
      const formatted = latest.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: hasCommas,
      });
      ref.current.textContent = `${match[1]}${formatted}${match[3]}`;
    });
    return () => unsubscribe();
  }, [decimals, hasCommas, match, springVal]);

  if (!match) {
    return <span>{raw}</span>;
  }

  return (
    <span ref={ref} aria-label={raw}>
      {`${match[1]}0${match[3]}`}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-primary-dark via-primary to-primary-dark text-white">
      {/* Subtle geometric background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-ink/15 blur-2xl"
      />

      <motion.dl
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="relative mx-auto grid max-w-6xl grid-cols-1 gap-5 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((s, idx) => {
          const Icon = STAT_ICONS[idx % STAT_ICONS.length];

          return (
            <motion.div
              key={s.label}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 380, damping: 26 }}
              className="group flex flex-col items-center rounded-xl border border-white/20 bg-white/10 px-6 py-7 text-center shadow-sm backdrop-blur-xs transition-colors hover:border-white/35 hover:bg-white/15"
            >
              {/* Circular Translucent Icon Badge */}
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary shadow-sm transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-5 w-5 stroke-[2]" />
              </div>

              {/* Animated Metric Value */}
              <dd className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
                <AnimatedCounter value={s.value} />
              </dd>

              {/* Short Accent Divider */}
              <div className="my-3 h-0.5 w-8 rounded-full bg-white/40 transition-all duration-300 group-hover:w-12 group-hover:bg-white" />

              {/* Metric Label */}
              <dt className="text-xs font-semibold uppercase tracking-wider text-white/95 md:text-sm">
                {s.label}
              </dt>
            </motion.div>
          );
        })}
      </motion.dl>
    </section>
  );
}