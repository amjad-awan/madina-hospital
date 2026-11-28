
"use client";

import { useState } from "react";
import {
  Clock,
  MapPin,
  Phone,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { clinic, nav } from "@/data/site";

export default function Header() {
  const first = clinic.contacts[0];
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      y: -10,
    },
    visible: {
      opacity: 1,
      height: "auto",
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut" as const,
        staggerChildren: 0.06,
      },
    },
    exit: {
      opacity: 0,
      height: 0,
      y: -10,
      transition: {
        duration: 0.2,
        ease: "easeIn" as const,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -12 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.2 },
    },
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      {/* Main Header */}
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <div className="flex min-h-[76px] items-center justify-between gap-3 py-3">

          {/* Logo */}
          <a
            href="#home"
            onClick={closeMenu}
            className="flex min-w-0 items-center gap-2.5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-2xl font-bold text-white shadow-sm">
              +
            </span>

            <span className="min-w-0 leading-tight">
              <span className="block truncate text-base font-extrabold text-ink sm:text-lg">
                {clinic.shortName}
              </span>
              <span className="block text-[11px] text-gray-500 sm:text-xs">
                & Clinical Lab
              </span>
            </span>
          </a>

          {/* Desktop Contact Information */}
          <div className="hidden items-center gap-5 xl:flex">

            <div className="flex items-center gap-2.5">
              <Clock className="h-5 w-5 shrink-0 text-primary" />
              <div className="text-xs">
                <b className="block text-sm text-ink">Open daily</b>
                <span className="text-gray-500">Doctor timings below</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <MapPin className="h-5 w-5 shrink-0 text-primary" />
              <div className="text-xs">
                <b className="block text-sm text-ink">{clinic.area}</b>
                <span className="text-gray-500">Jhang Road</span>
              </div>
            </div>

            <a
              href={`tel:${first.phone}`}
              className="flex items-center gap-2.5 transition-colors hover:text-primary"
            >
              <Phone className="h-5 w-5 shrink-0 text-primary" />
              <div className="text-xs">
                <b className="block text-sm text-ink">Call us</b>
                <span className="text-gray-500">{first.phone}</span>
              </div>
            </a>
          </div>

          {/* Mobile / Tablet Actions */}
          <div className="flex shrink-0 items-center gap-2 xl:hidden">

            <a
              href={`tel:${first.phone}`}
              aria-label="Call clinic"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors hover:bg-primary/20"
            >
              <Phone className="h-5 w-5" />
            </a>

            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white transition-colors hover:bg-primary-dark"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isMenuOpen ? "close" : "menu"}
                  initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="flex"
                >
                  {isMenuOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden bg-primary text-white xl:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
          <ul className="flex gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="block px-4 py-3 text-sm font-medium transition-colors hover:bg-primary-dark"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#appointment"
            className="bg-primary-dark px-5 py-3 text-sm font-semibold transition-colors hover:bg-ink"
          >
            Appointment now
          </a>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence initial={false}>
        {isMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            key="mobile-navigation"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
            className="overflow-hidden border-t border-gray-100 bg-white shadow-xl xl:hidden"
          >
            <div className="mx-auto max-w-6xl px-4 pb-5 pt-3 sm:px-5">

              <ul className="space-y-1">
                {nav.map((n) => (
                  <motion.li key={n.href} variants={itemVariants}>
                    <a
                      href={n.href}
                      onClick={closeMenu}
                      className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-primary/10 hover:text-primary"
                    >
                      {n.label}
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Mobile Contact Details */}
              <div className="mt-4 space-y-3 rounded-xl bg-gray-50 p-4">

                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm font-semibold text-ink">Open daily</p>
                    <p className="text-xs text-gray-500">
                      Doctor timings below
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {clinic.area}
                    </p>
                    <p className="text-xs text-gray-500">Jhang Road</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-primary" />
                  <a
                    href={`tel:${first.phone}`}
                    className="text-sm font-semibold text-ink"
                  >
                    {first.phone}
                  </a>
                </div>
              </div>

              {/* Appointment CTA */}
              <motion.a
                variants={itemVariants}
                href="#appointment"
                onClick={closeMenu}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-primary-dark"
              >
                Book an Appointment
                <ChevronRight className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
