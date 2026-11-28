import {
  ChevronRight,
  Facebook,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from "lucide-react";
import { clinic, facilities, footerLinks } from "@/data/site";

const FOOTER_NEWS = [
  {
    id: "fn-1",
    title: "1-Day Free Chest & Respiratory Camp on Nov 29",
    date: "29 Nov 2026",
    href: "#news",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "fn-2",
    title: "Color Doppler Ultrasound, ECG & Lab Under One Roof",
    date: "18 Nov 2026",
    href: "#services",
    image:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "fn-3",
    title: "Sunday Child, Chest & Gastroenterology Consultations",
    date: "08 Nov 2026",
    href: "#timetable",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=200&q=80",
  },
];

export default function Footer() {
  const primaryContact = clinic.contacts[0];

  return (
    <footer
      id="contact"
      className="scroll-mt-20 bg-footer text-sm text-white/75"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Column 1: Clinic Brand, Intro, Address, Contact & Social Icons */}
        <div>
          <a href="#home" className="inline-flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-xl font-bold text-white">
              +
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-extrabold tracking-wide text-white">
                {clinic.shortName}
              </span>
              <span className="block text-[11px] font-medium text-white/65">
                Poly Clinic &amp; Clinical Lab
              </span>
            </span>
          </a>

          <p className="mt-4 leading-relaxed text-white/70">
            {clinic.tagline ||
              "Specialist consultations, diagnostics, and pharmacy care organized under one roof."}
          </p>

          <ul className="mt-5 divide-y divide-white/10 border-t border-white/10 text-xs">
            <li className="py-2.5">
              <a
                href={clinic.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 text-white/80 transition-colors hover:text-primary"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{clinic.address}</span>
              </a>
            </li>

            {primaryContact && (
              <li className="py-2.5">
                <a
                  href={`tel:${primaryContact.phone.replace(/-/g, "")}`}
                  className="flex items-center gap-2.5 text-white/80 transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  <span>
                    {primaryContact.name} · {primaryContact.phone}
                  </span>
                </a>
              </li>
            )}

            {clinic.contacts.slice(1).map((c) => (
              <li key={c.phone} className="py-2.5">
                <a
                  href={`tel:${c.phone.replace(/-/g, "")}`}
                  className="flex items-center gap-2.5 text-white/80 transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  <span>
                    {c.name} · {c.phone}
                  </span>
                </a>
              </li>
            ))}

            {/* {clinic?.email && (
              <li className="py-2.5">
                <a
                  href={`mailto:${clinic.email}`}
                  className="flex items-center gap-2.5 text-white/80 transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <span>{clinic.email}</span>
                </a>
              </li>
            )} */}
          </ul>

          {/* Social Row */}
          <div className="mt-5 flex items-center gap-2">
            <a
              href={clinic.mapUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Clinic location"
              className="flex h-7 w-7 items-center justify-center rounded-xs bg-primary text-white transition-colors hover:bg-primary-dark"
            >
              <Globe className="h-3.5 w-3.5" />
            </a>
            <a
              href={`https://wa.me/${clinic.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="flex h-7 w-7 items-center justify-center rounded-xs bg-primary text-white transition-colors hover:bg-primary-dark"
            >
              <MessageCircle className="h-3.5 w-3.5" />
            </a>
            <a
              href="#appointment"
              aria-label="Book appointment"
              className="flex h-7 w-7 items-center justify-center rounded-xs bg-primary text-white transition-colors hover:bg-primary-dark"
            >
              <Share2 className="h-3.5 w-3.5" />
            </a>
            <a
              href="#contact"
              aria-label="Clinic community"
              className="flex h-7 w-7 items-center justify-center rounded-xs bg-primary text-white transition-colors hover:bg-primary-dark"
            >
              <Facebook className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Column 2: USEFUL LINKS */}
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-wider !text-white">
            Useful Links
          </h3>
          <div className="mt-2.5 h-0.5 w-8 bg-primary" />

          <ul className="mt-5 divide-y divide-white/10 text-xs">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="flex items-center gap-2 py-2.5 text-white/75 transition-colors hover:text-primary"
                >
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: SERVICES */}
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-wider !text-white">
            Services
          </h3>
          <div className="mt-2.5 h-0.5 w-8 bg-primary" />

          <ul className="mt-5 divide-y divide-white/10 text-xs">
            {facilities.slice(0, 6).map((f) => (
              <li key={f.title}>
                <a
                  href="#services"
                  className="flex items-center gap-2 py-2.5 text-white/75 transition-colors hover:text-primary"
                >
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>{f.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: LATEST NEWS */}
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-wider !text-white">
            Latest News
          </h3>
          <div className="mt-2.5 h-0.5 w-8 bg-primary" />

          <ul className="mt-5 space-y-4">
            {FOOTER_NEWS.map((item) => (
              <li key={item.id}>
                <a href={item.href} className="group flex items-start gap-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-14 w-16 shrink-0 rounded-xs object-cover transition-opacity group-hover:opacity-90"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-xs font-medium leading-snug text-white/85 transition-colors group-hover:text-primary">
                      {item.title}
                    </p>
                    <span className="mt-1 block text-[11px] text-primary">
                      {item.date}
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">
        © {new Date().getFullYear()} {clinic.name}. All rights reserved.
      </div>
    </footer>
  );
}
