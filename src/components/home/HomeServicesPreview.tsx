"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { useParallax, useStagger } from "@/components/animations/gsap";
import { serviceCategories } from "@/data/services";

export default function HomeServicesPreview() {
  const listStagger = useStagger({ stagger: 0.1, x: 28, y: 0 });
  const bgParallax = useParallax<HTMLDivElement>({ scrub: true });

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-6 text-white shadow-[0_18px_60px_rgba(0,0,0,0.45)] md:p-8">
      <div
        ref={bgParallax}
        className="pointer-events-none absolute inset-0 opacity-60"
      >
        <div className="absolute -left-12 top-0 h-48 w-48 rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-amber-300/15 blur-3xl" />
      </div>
      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-emerald-100">
              What we do
            </p>
            <h2 className="text-2xl font-semibold md:text-3xl">Services snapshot</h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
          >
            Explore all services
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div
          ref={listStagger}
          className="grid gap-3 md:grid-cols-5 md:gap-4"
        >
          {serviceCategories.map((category, idx) => (
            <Link
              key={category.slug}
              href={`/services/${category.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-200 hover:-translate-y-1 hover:border-emerald-200/60"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/6 via-transparent to-amber-300/10 opacity-0 transition group-hover:opacity-100" />
              <div className="relative z-10 space-y-2">
                <p className="text-sm font-semibold text-emerald-100">0{idx + 1}</p>
                <p className="text-lg font-semibold leading-tight">{category.title}</p>
                <p className="text-sm text-white/65 line-clamp-2">{category.summary}</p>
              </div>
              <span className="relative z-10 mt-3 inline-flex items-center gap-2 text-xs font-semibold text-emerald-100 transition group-hover:gap-3">
                View
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
