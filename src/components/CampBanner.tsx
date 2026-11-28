import { CalendarDays } from "lucide-react";
import { specialCamp } from "@/data/site";
import { btnPrimary } from "./ui";

export default function CampBanner() {
  if (!specialCamp.enabled) return null;
  return (
    <section className="bg-primary text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold !text-white md:text-3xl">{specialCamp.title}</h2>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm font-semibold">
            <CalendarDays className="h-5 w-5" /> {specialCamp.date} · {specialCamp.time} · {specialCamp.doctor}
          </p>
          <p className="mt-2 max-w-2xl text-sm text-white/90">{specialCamp.description}</p>
        </div>
        <a href="#appointment" className={`${btnPrimary} !bg-accent !text-ink hover:!bg-white`}>Reserve a visit</a>
      </div>
    </section>
  );
}
