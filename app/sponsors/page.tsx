import type { Metadata } from "next";
import { ArrowRight, Award, CheckCircle2, GraduationCap, Handshake, Leaf, Mail, Megaphone, Target } from "lucide-react";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import { SponsorGrid } from "@/components/EventsSponsors";
import { Reveal, SectionHeading } from "@/components/ui";
import { Footer } from "@/components/VenueContact";
import { conference, sponsors, sponsorTiers, whySponsor } from "@/lib/siteData";

export const metadata: Metadata = {
  title: `Sponsors | ${conference.shortName} | IIT Roorkee`,
  description: `Sponsorship and exhibition opportunities at ${conference.fullTitle}, ${conference.dates}, ${conference.venue}.`,
};

const whyIcons = [Target, Megaphone, GraduationCap, Leaf];

const tierStyle = {
  platinum: { ring: "ring-slate-300", badge: "bg-gradient-to-r from-slate-200 via-white to-slate-300 text-navy-900", top: "from-slate-300 via-slate-100 to-slate-400" },
  gold: { ring: "ring-gold-500", badge: "bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900", top: "from-gold-600 via-gold-400 to-gold-600" },
  silver: { ring: "ring-navy-100", badge: "bg-gradient-to-r from-slate-300 to-slate-200 text-navy-900", top: "from-slate-400 via-slate-200 to-slate-400" },
  eco: { ring: "ring-eco-100", badge: "bg-gradient-to-r from-eco-600 to-eco-500 text-white", top: "from-eco-700 via-eco-500 to-eco-700" },
} as const;

export default function SponsorsPage() {
  const mailto = `mailto:${conference.email}?subject=${encodeURIComponent("Sponsorship – ICTWM 3.0")}`;
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow={`${conference.shortName} · Partners`}
          title="Sponsors"
          tagline="Partner with IIT Roorkee to turn waste into worth and power a circular, net-zero future."
          image="/images/slider/wind-farm.jpg"
          crumbs={[{ label: "Home", href: "/#home" }, { label: "Sponsors" }]}
        >
          <div className="flex flex-wrap gap-3">
            <a
              href={mailto}
              className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 font-semibold text-navy-900 shadow-lg shadow-gold-500/30 transition hover:-translate-y-0.5 hover:bg-gold-400"
            >
              Become a Sponsor
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#packages"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-7 py-3.5 font-semibold text-white backdrop-blur transition hover:border-gold-400 hover:text-gold-400"
            >
              View Packages
            </a>
          </div>
        </PageHero>

        {/* Current sponsors */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading eyebrow="Our Partners" title="Sponsors of ICTWM 3.0" />
            <SponsorGrid items={sponsors} />
          </div>
        </section>

        {/* Why sponsor */}
        <section className="bg-navy-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading eyebrow="Why Partner With Us" title="Why Sponsor ICTWM 3.0?" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {whySponsor.map((w, i) => {
                const Icon = whyIcons[i % whyIcons.length];
                return (
                  <Reveal key={w.title} delay={i * 90}>
                    <div className="group h-full rounded-2xl border border-navy-100 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-gold-500 hover:shadow-xl">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-eco-50 text-eco-700 transition group-hover:bg-eco-600 group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </span>
                      <h3 className="mt-4 font-display text-lg font-semibold text-navy-700">{w.title}</h3>
                      <p className="mt-2 text-sm text-slate-600">{w.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Packages */}
        <section id="packages" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Packages"
              title="Sponsorship Packages"
              subtitle="Packages can be customised to your goals. Contact us for amounts and the detailed sponsorship brochure."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {sponsorTiers.map((t, i) => {
                const st = tierStyle[t.accent];
                return (
                  <Reveal key={t.name} delay={i * 90}>
                    <div className={`flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg shadow-navy-900/5 ring-2 ${st.ring}`}>
                      <div className={`h-2 bg-gradient-to-r ${st.top}`} />
                      <div className="flex flex-1 flex-col p-6">
                        <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-wider uppercase shadow-sm ${st.badge}`}>
                          <Award className="h-3.5 w-3.5" /> {t.name}
                        </span>
                        <p className="mt-4 font-display text-2xl font-bold text-navy-700">{t.price ?? "On Request"}</p>
                        <ul className="mt-5 flex-1 space-y-3">
                          {t.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2 text-sm text-slate-700">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-eco-600" />
                              {b}
                            </li>
                          ))}
                        </ul>
                        <a
                          href={`mailto:${conference.email}?subject=${encodeURIComponent(`${t.name} Sponsorship – ICTWM 3.0`)}`}
                          className="mt-6 flex items-center justify-center gap-2 rounded-full border-2 border-navy-700 py-2.5 text-sm font-semibold text-navy-700 transition hover:bg-navy-700 hover:text-white"
                        >
                          Enquire <ArrowRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-navy-50 pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <div className="flex flex-col items-center gap-6 rounded-3xl bg-gradient-to-br from-navy-700 to-navy-900 px-6 py-12 text-center text-white shadow-xl sm:px-12 md:flex-row md:text-left">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gold-500 text-navy-900">
                  <Handshake className="h-8 w-8" />
                </span>
                <div className="flex-1">
                  <h2 className="font-display text-2xl font-bold sm:text-3xl">Let&apos;s build a circular future together</h2>
                  <p className="mt-2 text-navy-100">
                    Write to the organising secretariat for the sponsorship brochure, custom packages or exhibition space.
                  </p>
                </div>
                <a
                  href={mailto}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 font-semibold text-navy-900 transition hover:bg-gold-400"
                >
                  <Mail className="h-4 w-4" /> {conference.email}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
