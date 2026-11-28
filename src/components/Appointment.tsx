"use client";

import { useState } from "react";
import {
  Activity,
  Building2,
  CalendarDays,
  FlaskConical,
  Pill,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { clinic, doctors } from "@/data/site";
import { Section } from "./ui";

const field =
  "w-full rounded border border-slate-200 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-primary focus:outline-none";

const whyItems: {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
}[] = [
  {
    title: "Specialist Doctors",
    description:
      "Experienced consultants across chest, child, heart, skin, stomach, and orthopedic care.",
    icon: Stethoscope,
    href: "#doctors",
  },
  {
    title: "Diagnostics & Lab",
    description:
      "ECG, echocardiography, color Doppler ultrasound, and clinical lab in the same building.",
    icon: FlaskConical,
    href: "#services",
  },
  {
    title: "On-Site Pharmacy",
    description:
      "Convenient access to prescribed medicines right after your consultation.",
    icon: Pill,
    href: "#services",
  },
  {
    title: "Sehat Sahulat & Care",
    description:
      "Bone and joint surgery support alongside coordinated clinic and lab services.",
    icon: Building2,
    href: "#departments",
  },
];

export default function Appointment() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    doctor: doctors[0].name,
    date: "",
    message: "",
  });

  const set =
    (k: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) =>
      setForm({ ...form, [k]: e.target.value });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = `Appointment request%0AName: ${form.name}%0APhone: ${form.phone}%0ADoctor: ${form.doctor}%0APreferred date: ${form.date || "-"}%0AMessage: ${form.message || "-"}`;
    window.open(
      `https://wa.me/${clinic.whatsapp}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <Section id="appointment">
      <div className="grid items-start gap-10 lg:grid-cols-12">
        {/* Left Column: WHY CHOOSE US + 2x2 Feature Cards (7 cols) */}
        <div className="lg:col-span-7">
          <h2 className="text-2xl font-extrabold uppercase tracking-wide text-ink md:text-3xl">
            Why Choose <span className="text-primary">Us</span>
          </h2>
          <p className="mt-2 text-sm font-medium text-primary">
            {clinic.tagline || "Complete Care Under One Roof"}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500">
            Send your appointment request and we will confirm your slot by phone.
            Tests, scans, and specialist consultations are organized to save
            your time.
          </p>
          <div className="mt-3 h-0.5 w-10 bg-primary" />

          {/* 2x2 Cards Grid Matching Reference */}
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {whyItems.map((item) => {
              const Icon = item.icon ?? Activity;
              return (
                <article
                  key={item.title}
                  className="flex items-start gap-4 border border-slate-200/90 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-sm">
                    <Icon className="h-5 w-5 stroke-[1.8]" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                      {item.description}
                    </p>
                    <a
                      href={item.href}
                      className="mt-3 inline-block text-xs font-medium text-primary hover:text-primary-dark hover:underline"
                    >
                      Read More
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right Column: MAKE AN APPOINTMENT Form Card (5 cols) */}
        <div className="lg:col-span-5">
          <form
            onSubmit={submit}
            className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/90 shadow-md"
          >
            {/* Header Banner with Calendar Icon */}
            <div className="flex items-center justify-center gap-2.5 bg-primary px-6 py-4 text-white">
              <CalendarDays className="h-5 w-5 shrink-0" />
              <h3 className="text-base font-bold uppercase tracking-wider !text-white">
                Make an Appointment
              </h3>
            </div>

            {/* Form Fields */}
            <div className="space-y-3.5 p-6">
              <input
                required
                className={field}
                placeholder="Name"
                value={form.name}
                onChange={set("name")}
                aria-label="Your name"
              />

              <input
                required
                className={field}
                placeholder="Phone Number"
                inputMode="tel"
                value={form.phone}
                onChange={set("phone")}
                aria-label="Phone number"
              />

              <select
                className={field}
                value={form.doctor}
                onChange={set("doctor")}
                aria-label="Doctor"
              >
                {doctors.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name} — {d.specialty} ({d.schedule})
                  </option>
                ))}
              </select>

              <input
                className={field}
                type="date"
                value={form.date}
                onChange={set("date")}
                aria-label="Appointment date"
              />

              <textarea
                rows={4}
                className={field}
                placeholder="Message"
                value={form.message}
                onChange={set("message")}
                aria-label="Message"
              />

              <button
                type="submit"
                className="mt-1 w-full cursor-pointer rounded bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark"
              >
                Send Your Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
}
