import {
  ArrowRight,
  CalendarDays,
  CarFront,
  CheckCircle2,
  Handshake,
  Mail,
  MapPin,
  Mic2,
  Rocket,
  Store,
  UsersRound,
  Zap,
} from "lucide-react";
import { conference, events, type ExpoEvent } from "@/lib/siteData";
import Header from "./Header";
import PageHero from "./PageHero";
import { Reveal, SectionHeading } from "./ui";
import { Footer } from "./VenueContact";

const highlightIcons = [Store, Mic2, UsersRound, Handshake, Zap];

export const eventIcon = (slug: string) => (slug === "cars-expo" ? CarFront : Rocket);

/** Full landing page for one expo (Startup Expo, Cars Expo, ...). Content comes from `events` in siteData. */
export default function EventLanding({ event }: { event: ExpoEvent }) {
  const mailto = `mailto:${conference.email}?subject=${encodeURIComponent(event.enquirySubject)}`;
  const others = events.filter((e) => e.slug !== event.slug);
  const Icon = eventIcon(event.slug);

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow={`${conference.shortName} · Event`}
          title={event.title}
          tagline={event.tagline}
          image={event.heroImage}
          crumbs={[{ label: "Home", href: "/#home" }, { label: "Events", href: "/#events" }, { label: event.title }]}
        >
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur">
              <CalendarDays className="h-4 w-4 text-gold-400" /> {conference.dates}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur">
              <MapPin className="h-4 w-4 text-gold-400" /> {conference.venueShort}
            </span>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={mailto}
              className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 font-semibold text-navy-900 shadow-lg shadow-gold-500/30 transition hover:-translate-y-0.5 hover:bg-gold-400"
            >
              {event.applyLabel}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#participate"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-7 py-3.5 font-semibold text-white backdrop-blur transition hover:border-gold-400 hover:text-gold-400"
            >
              How to Participate
            </a>
          </div>
        </PageHero>

        {/* Overview */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-3">
            <Reveal className="lg:col-span-2">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-eco-600 uppercase sm:text-sm">
                <span className="h-0.5 w-6 bg-eco-500" /> Overview
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-navy-700 sm:text-4xl">About the {event.title}</h2>
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-700 sm:text-base">
                {event.overview.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <aside className="h-full rounded-2xl bg-gradient-to-br from-navy-700 to-navy-900 p-7 text-white shadow-xl">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-eco-500 to-eco-700 shadow-lg">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">At a Glance</h3>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-navy-100/70">When</dt>
                    <dd className="font-semibold">{conference.dates}</dd>
                  </div>
                  <div>
                    <dt className="text-navy-100/70">Where</dt>
                    <dd className="font-semibold">{conference.venue}</dd>
                  </div>
                  <div>
                    <dt className="text-navy-100/70">Part of</dt>
                    <dd className="font-semibold">{conference.shortName} — {conference.titleLine1}</dd>
                  </div>
                  <div>
                    <dt className="text-navy-100/70">Enquiries</dt>
                    <dd>
                      <a href={mailto} className="font-semibold break-all hover:text-gold-400">
                        {conference.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </aside>
            </Reveal>
          </div>
        </section>

        {/* Highlights */}
        <section className="bg-navy-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading eyebrow="What to Expect" title="Highlights" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {event.highlights.map((h, i) => {
                const HIcon = highlightIcons[i % highlightIcons.length];
                return (
                  <Reveal key={h.title} delay={i * 90}>
                    <div className="group h-full rounded-2xl border border-navy-100 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-gold-500 hover:shadow-xl hover:shadow-navy-900/10">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-eco-50 text-eco-700 transition group-hover:bg-eco-600 group-hover:text-white">
                        <HIcon className="h-6 w-6" />
                      </span>
                      <h3 className="mt-4 font-display text-lg font-semibold text-navy-700">{h.title}</h3>
                      <p className="mt-2 text-sm text-slate-600">{h.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Who + How */}
        <section id="participate" className="bg-white py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl p-7 ring-1 ring-navy-100">
                <h2 className="font-display text-2xl font-bold text-navy-700">Who Should Participate</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {event.whoShouldParticipate.map((w) => (
                    <li key={w} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-eco-600" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="h-full rounded-2xl bg-gradient-to-br from-navy-700 to-navy-900 p-7 text-white shadow-xl">
                <h2 className="font-display text-2xl font-bold">How to Participate</h2>
                <ol className="mt-6 space-y-5">
                  {event.howToParticipate.map((s, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-navy-900">
                        {i + 1}
                      </span>
                      <span className="pt-1 text-sm text-navy-100">{s}</span>
                    </li>
                  ))}
                </ol>
                <a
                  href={mailto}
                  className="mt-8 flex items-center justify-center gap-2 rounded-full bg-gold-500 py-3 font-semibold text-navy-900 transition hover:bg-gold-400"
                >
                  <Mail className="h-4 w-4" /> {event.applyLabel}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Other events + conference CTA */}
        <section className="bg-navy-50 py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2">
            {others.map((o) => {
              const OIcon = eventIcon(o.slug);
              return (
                <Reveal key={o.slug}>
                  <a
                    href={`/events/${o.slug}`}
                    className="group flex h-full items-center gap-5 rounded-2xl bg-white p-6 ring-1 ring-navy-100 transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-eco-500 to-navy-700 text-white">
                      <OIcon className="h-7 w-7" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-xs font-bold tracking-widest text-eco-600 uppercase">Also at ICTWM 3.0</span>
                      <span className="block font-display text-xl font-bold text-navy-700">{o.title}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 text-navy-700 transition group-hover:translate-x-1" />
                  </a>
                </Reveal>
              );
            })}
            <Reveal delay={100}>
              <a
                href="/sponsors"
                className="group flex h-full items-center gap-5 rounded-2xl bg-white p-6 ring-1 ring-navy-100 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-500 to-gold-600 text-navy-900">
                  <Handshake className="h-7 w-7" />
                </span>
                <span className="flex-1">
                  <span className="block text-xs font-bold tracking-widest text-eco-600 uppercase">Partner with us</span>
                  <span className="block font-display text-xl font-bold text-navy-700">Sponsorship Opportunities</span>
                </span>
                <ArrowRight className="h-5 w-5 text-navy-700 transition group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
