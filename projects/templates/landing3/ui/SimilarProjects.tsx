import Image from "next/image";
import Link from "next/link";
import { getProjectBySlug } from "@/projects/data/projects";
import type { ProjectData } from "@/projects/data/types";

/**
 * Cards sit above the footer. `slugs` are project slugs from projects/data/projects.ts,
 * each card is built from that project's own data. `rounded` is for the landing 2 style.
 */
export function SimilarProjects({ slugs, rounded = false }: { slugs: string[]; rounded?: boolean }) {
  const projects = slugs.map(getProjectBySlug).filter((p): p is ProjectData => Boolean(p));
  // No similar projects, no section.
  if (projects.length === 0) return null;
  const radius = rounded ? "rounded-3xl" : "";
  return (
    <section id="similar-projects" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 text-center md:mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Explore more</p>
          <h2 className="mt-3 font-serif text-4xl text-navy md:text-5xl">Similar projects</h2>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <li key={p.slug} className={`overflow-hidden border border-silver bg-ivory ${radius}`}>
              <Link href={`/${p.slug}`} className="block">
                <div className="relative aspect-[4/3]">
                  <Image src={p.heroImage.src} alt={p.heroImage.alt} fill loading="lazy" sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-navy">{p.name}</h3>
                  <p className="mt-1 text-sm text-navy/70">
                    {p.location.locality}, {p.location.city}
                  </p>
                  <p className="text-sm text-navy/70">
                    {p.configurations.length > 0 ? p.configurations.map((c) => c.name).join(", ") : p.propertyType}
                  </p>
                  <span className="mt-5 inline-block text-sm font-medium text-navy underline decoration-gold underline-offset-4">
                    View project
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
