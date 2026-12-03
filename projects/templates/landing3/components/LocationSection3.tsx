"use client";

import { useState } from "react";
import { FiMapPin } from "react-icons/fi";
import { SectionHeading } from "@/projects/templates/landing3/ui/SectionHeading";
import { LazyMap } from "@/projects/templates/landing3/ui/LazyMap";
import type { ProjectData } from "@/projects/data/types";

const ALL = "All";

export function LocationSection3({ project }: { project: ProjectData }) {
  const { location, nearby } = project;
  const [activeTab, setActiveTab] = useState(ALL);

  const tabs = [ALL, ...Array.from(new Set(nearby.map((n) => n.category)))];
  const places = nearby.filter(
    (n) => activeTab === ALL || n.category === activeTab,
  );

  return (
    <section
      id="location"
      className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28"
    >
      <SectionHeading
        title={`Location in ${location.locality}, ${location.city}`}
      />

      <div className="grid gap-8 md:grid-cols-2 md:items-start lg:gap-12">
        {/* LEFT */}
        <div className="flex flex-col md:h-[560px]">
          <address className="flex shrink-0 items-start gap-4 rounded-2xl bg-ivory p-5 not-italic leading-relaxed">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-gold">
              <FiMapPin aria-hidden />
            </span>
            <span>
              <span className="block text-xs uppercase tracking-[0.15em] text-navy/55">
                Address
              </span>
              <b className="text-navy">{location.address}</b>
            </span>
          </address>

          {/* Filter tabs */}
          <div
            role="tablist"
            aria-label="Nearby places"
            className="mt-6 flex shrink-0 flex-wrap gap-2"
          >
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={tab === activeTab}
                onClick={() => setActiveTab(tab)}
                className={`min-h-11 rounded-full border px-5 text-sm font-medium transition-colors duration-300 ${
                  tab === activeTab
                    ? "border-navy bg-navy text-white"
                    : "border-beige bg-white text-navy hover:border-gold hover:text-gold"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* List: bachi hui height leti hai, zyada ho to scroll */}
          <ul
            key={activeTab}
            role="tabpanel"
            className="mt-5 max-h-[420px] min-h-0 flex-1 animate-[fadeIn_0.4s_ease-out] space-y-3 overflow-y-auto pr-1 md:max-h-none"
          >
            {places.map((n) => (
              <li
                key={n.name}
                className="group flex items-center gap-4 rounded-2xl border border-beige bg-white p-4 transition duration-300 hover:translate-x-1 hover:border-gold/60 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
                  <FiMapPin aria-hidden />
                </span>

                <span className="flex-1">
                  <span className="block text-navy transition-colors group-hover:text-gold">
                    {n.name}
                  </span>
                  <span className="block text-xs text-navy/55">
                    {n.category}
                  </span>
                </span>

                {n.distance && (
                  <span className="ml-auto shrink-0 rounded-full bg-ivory px-3 py-1 text-sm font-medium">
                    {n.distance}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT: map (fixed height) */}
        <div className="h-[380px] overflow-hidden rounded-3xl border border-beige shadow-[0_25px_60px_-35px_rgba(16,20,61,0.5)] md:sticky md:top-24 md:h-[560px]">
          <LazyMap
            src={location.mapEmbedUrl}
            title={`Map showing ${project.name}`}
          />
        </div>
      </div>
    </section>
  );
}
