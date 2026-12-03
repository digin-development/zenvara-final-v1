import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import { projects } from "@/projects/data/projects";

// Hidden page: it is not in the header, footer or sitemap.xml, and Google is told not to index it.
// Open it directly at /projects. Every project in projects/data/projects.ts is listed here.
export const metadata: Metadata = {
  title: "All Projects",
  description: "All project pages added on the website.",
  robots: { index: false, follow: false },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="All Projects"
        text={`${projects.length} project page${projects.length === 1 ? "" : "s"} added so far.`}
        image="services"
      />

      <section className="bg-ivory py-16 md:py-24">
        <Container>
          {projects.length === 0 ? (
            <p className="text-center text-navy/70">No projects added yet.</p>
          ) : (
            <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => {
                const possession = p.possession || p.possessionYear;
                return (
                  <li
                    key={p.slug}
                    className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/5 transition-shadow duration-300 hover:shadow-xl"
                  >
                    <Link href={`/${p.slug}`} className="block">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={p.heroImage.src}
                          alt={p.heroImage.alt}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {p.status && (
                          <span className="absolute left-4 top-4 rounded-full bg-navy/85 px-3 py-1 text-xs tracking-wide text-ivory">
                            {p.status}
                          </span>
                        )}
                      </div>

                      <div className="p-6">
                        <h2 className="font-serif text-2xl text-navy">{p.name}</h2>
                        <p className="mt-1 text-sm text-navy/70">{p.tagline}</p>

                        <dl className="mt-5 space-y-2 text-sm">
                          <div className="flex justify-between gap-4">
                            <dt className="text-navy/60">Location</dt>
                            <dd className="text-right text-navy">
                              {p.location.locality}, {p.location.city}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-navy/60">Developer</dt>
                            <dd className="text-right text-navy">{p.developer.name}</dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-navy/60">Type</dt>
                            <dd className="text-right text-navy">{p.propertyType}</dd>
                          </div>
                          {possession && (
                            <div className="flex justify-between gap-4">
                              <dt className="text-navy/60">Possession</dt>
                              <dd className="text-right text-navy">{possession}</dd>
                            </div>
                          )}
                          {p.configurations.length > 0 && (
                            <div className="flex justify-between gap-4">
                              <dt className="text-navy/60">Configurations</dt>
                              <dd className="text-right text-navy">
                                {p.configurations.map((c) => c.name).join(", ")}
                              </dd>
                            </div>
                          )}
                        </dl>

                        <div className="mt-6 flex items-center justify-between border-t border-navy/10 pt-4 text-sm">
                          <span className="text-navy/60">/{p.slug}</span>
                          <span className="text-gold group-hover:underline">View page →</span>
                        </div>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Container>
      </section>
    </>
  );
}
