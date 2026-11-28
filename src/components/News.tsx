import { Section } from "./ui";

interface NewsPost {
  id: string;
  day: string;
  month: string;
  title: string;
  author: string;
  comments: number;
  likes: number;
  excerpt: string;
  image: string;
  href: string;
}

const NEWS_POSTS: NewsPost[] = [
  {
    id: "free-chest-camp",
    day: "29",
    month: "NOV",
    title: "1-Day Free Chest & Respiratory Camp",
    author: "Dr. Hafiz Kamal Din",
    comments: 14,
    likes: 28,
    excerpt:
      "Special free consultation camp on Sunday, November 29, 2026 (1:00 PM – 5:00 PM) for asthma, allergy, TB, and breathing concerns.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
    href: "#appointment",
  },
  {
    id: "diagnostics-under-one-roof",
    day: "18",
    month: "NOV",
    title: "Diagnostics, Lab & Color Doppler Updates",
    author: "Madina Poly Clinic",
    comments: 9,
    likes: 21,
    excerpt:
      "Same-building ECG, echocardiography, color Doppler ultrasound, and clinical lab support to keep specialist visits fast and clear.",
    image:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80",
    href: "#services",
  },
  {
    id: "child-specialist-care",
    day: "08",
    month: "NOV",
    title: "Pediatric & Newborn Care Guidance",
    author: "Dr. Muhammad Asif Raza Dab",
    comments: 11,
    likes: 25,
    excerpt:
      "Practical tips on fever, breathing, nutrition, and timely checkups for infants and children every Sunday from 4:00 PM to 7:00 PM.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80",
    href: "#doctors",
  },
];

export default function LatestNews() {
  return (
    <Section id="news">
      {/* Centered Heading Matching Reference */}
      <div className="mx-auto mb-12 max-w-xl text-center">
        <h2 className="text-2xl font-extrabold uppercase tracking-wide text-ink md:text-3xl">
          Latest <span className="text-primary">News</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          Clinic updates, specialist camp announcements, and helpful health
          notes from our care team.
        </p>
      </div>

      {/* 3-Column News Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {NEWS_POSTS.map((post) => (
          <article
            key={post.id}
            className="group flex flex-col border border-slate-200/80 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            {/* Top Image + Translucent Blue Date Badge */}
            <div className="relative h-52 w-full overflow-hidden bg-slate-100">
              <img
                src={post.image}
                alt={post.title}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />

              <div
                aria-label={`Published ${post.day} ${post.month}`}
                className="absolute left-3.5 top-3.5 flex h-14 w-14 flex-col items-center justify-center rounded bg-primary/90 text-white shadow-sm"
              >
                <span className="text-lg font-bold leading-none">
                  {post.day}
                </span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-wider">
                  {post.month}
                </span>
              </div>
            </div>

            {/* Card Content */}
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-ink md:text-base">
                {post.title}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                Comment ({post.comments}) &nbsp; Likes ({post.likes}) &nbsp; By{" "}
                {post.author}
              </p>

              <p className="mt-4 text-xs leading-relaxed text-slate-500 sm:text-sm">
                {post.excerpt}
              </p>

              <div className="mt-auto pt-6">
                <a
                  href={post.href}
                  className="inline-block rounded bg-primary px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-primary-dark"
                >
                  Read More
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
