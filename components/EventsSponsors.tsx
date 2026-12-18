import { ArrowRight, Handshake, History, Mail, MapPin, Sparkles } from "lucide-react";
import { conference, events, pastConferences, seriesVision, sponsors } from "@/lib/siteData";
import { eventIcon } from "./EventLanding";
import { Reveal, SectionHeading } from "./ui";

export function Events() {
  return (
    <section id="events" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Beyond the Sessions"
          title="Events"
          subtitle={`Exhibitions running alongside ${conference.shortName} at IIT Roorkee.`}
        />
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {events.map((e, i) => {
            const Icon = eventIcon(e.slug);
            return (
              <Reveal key={e.slug} delay={i * 120}>
                <a
                  href={`/events/${e.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-gold-500 hover:shadow-xl hover:shadow-navy-900/10"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-eco-500 to-navy-700 text-white shadow-lg shadow-eco-700/30 transition duration-500 group-hover:rotate-6">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold text-navy-700">{e.title}</h3>
                  <p className="mt-3 flex-1 text-slate-600">{e.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-eco-700">
                    Explore {e.title}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PastConferences() {
  return (
    <section id="past-conferences" className="bg-navy-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our Journey" title="Past Conferences" subtitle={seriesVision} />
        <div className="relative mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {pastConferences.map((p, i) => (
            <Reveal key={p.edition} delay={i * 120}>
              <div className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-sm ring-1 ring-navy-100 transition hover:-translate-y-1 hover:shadow-lg">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                  <History className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-navy-700">{p.edition}</h3>
                {p.year || p.venue ? (
                  <>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                      <MapPin className="h-4 w-4 text-gold-600" />
                      {[p.year, p.venue].filter(Boolean).join(" · ")}
                    </p>
                    {p.theme && <p className="mt-3 text-sm font-medium text-eco-700">{p.theme}</p>}
                    {p.highlights && (
                      <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                        {p.highlights.map((h) => (
                          <li key={h}>• {h}</li>
                        ))}
                      </ul>
                    )}
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-4 text-sm font-semibold text-eco-700 hover:underline">
                        Visit website ↗
                      </a>
                    )}
                  </>
                ) : (
                  <p className="mt-2 text-sm text-slate-500 italic">Details updating soon.</p>
                )}
              </div>
            </Reveal>
          ))}
          <Reveal delay={pastConferences.length * 120}>
            <a
              href="/#home"
              className="flex h-full flex-col rounded-2xl bg-gradient-to-br from-navy-700 to-navy-900 p-7 text-white shadow-xl transition hover:-translate-y-1"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500 text-navy-900">
                <Sparkles className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold">{conference.shortName}</h3>
              <p className="mt-1 text-sm text-navy-100">
                {conference.dates} · IIT Roorkee
              </p>
              <p className="mt-3 text-sm font-medium text-gold-400">You are here — join us!</p>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Sponsor logos, or an "Updating Soon" panel while none are confirmed. Used on the home page and /sponsors. */
export function SponsorGrid({ items, showCta = true }: { items: typeof sponsors; showCta?: boolean }) {
  if (items.length === 0) {
    return (
      <Reveal>
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-dashed border-eco-500/50 bg-white/70 px-6 py-14 text-center">
          <span className="flex h-20 w-20 animate-float items-center justify-center rounded-full bg-gradient-to-br from-eco-500 to-navy-700 text-white shadow-lg shadow-eco-700/30">
            <Handshake className="h-9 w-9" />
          </span>
          <h3 className="mt-6 font-display text-3xl font-bold text-navy-700 sm:text-4xl">Updating Soon</h3>
          <p className="mt-3 max-w-md text-slate-600">
            Sponsors for ICTWM 3.0 will be announced here shortly. Interested in sponsoring? Get in touch.
          </p>
          {showCta && (
            <a
              href={`mailto:${conference.email}?subject=${encodeURIComponent("Sponsorship – ICTWM 3.0")}`}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 font-semibold text-navy-900 shadow-md shadow-gold-500/30 transition hover:-translate-y-0.5 hover:bg-gold-400"
            >
              <Mail className="h-4 w-4" /> Become a Sponsor
            </a>
          )}
        </div>
      </Reveal>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((s, i) => (
        <Reveal key={s.name} delay={(i % 4) * 80}>
          <a
            href={s.url ?? "/sponsors"}
            target={s.url ? "_blank" : undefined}
            rel={s.url ? "noopener noreferrer" : undefined}
            className="flex h-32 flex-col items-center justify-center gap-2 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy-100 transition hover:-translate-y-1 hover:shadow-lg"
          >
            {s.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={s.logo} alt={s.name} className="max-h-16 max-w-full object-contain" />
            ) : (
              <span className="text-center font-display font-semibold text-navy-700">{s.name}</span>
            )}
            {s.tier && <span className="text-[11px] font-bold tracking-wider text-eco-600 uppercase">{s.tier}</span>}
          </a>
        </Reveal>
      ))}
    </div>
  );
}

export function Sponsors() {
  return (
    <section id="sponsors" className="bg-eco-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our Partners" title="Sponsors" subtitle="Organisations supporting ICTWM 3.0." />
        <SponsorGrid items={sponsors} showCta={false} />
        <div className="mt-8 flex justify-center">
          <a
            href="/sponsors"
            className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 font-semibold text-navy-900 shadow-md shadow-gold-500/30 transition hover:-translate-y-0.5 hover:bg-gold-400"
          >
            Sponsorship Opportunities
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
