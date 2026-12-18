import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { WaveDivider } from "./WaterEffects";

/** Banner at the top of an inner page (event landing pages, sponsors). */
export default function PageHero({
  eyebrow,
  title,
  tagline,
  image,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  tagline: string;
  image: string;
  crumbs: { label: string; href?: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pt-16 pb-28 sm:pt-20 sm:pb-36">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-900/50" />

      <div className="mx-auto max-w-7xl px-4 text-white sm:px-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-navy-100/80 sm:text-sm">
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5" />}
              {c.href ? (
                <a href={c.href} className="hover:text-gold-400">
                  {c.label}
                </a>
              ) : (
                <span className="text-gold-400">{c.label}</span>
              )}
            </span>
          ))}
        </nav>

        <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-gold-400 uppercase backdrop-blur sm:text-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-eco-500" />
          {eyebrow}
        </p>
        <h1 className="mt-5 font-display text-4xl font-extrabold sm:text-6xl">
          <span className="text-gradient-gold">{title}</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base text-navy-100 sm:text-xl">{tagline}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>

      <WaveDivider color="#ffffff" />
    </section>
  );
}
