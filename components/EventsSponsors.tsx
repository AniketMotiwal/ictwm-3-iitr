import { CarFront, Handshake, Mail, Rocket } from "lucide-react";
import { conference, events, sponsors } from "@/lib/siteData";
import { Reveal, SectionHeading } from "./ui";

const eventIcons = [Rocket, CarFront];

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
            const Icon = eventIcons[i % eventIcons.length];
            return (
              <Reveal key={e.title} delay={i * 120}>
                <article className="group h-full rounded-2xl border border-navy-100 bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-gold-500 hover:shadow-xl hover:shadow-navy-900/10">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-eco-500 to-navy-700 text-white shadow-lg shadow-eco-700/30 transition duration-500 group-hover:rotate-6">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold text-navy-700">{e.title}</h3>
                  <p className="mt-3 text-slate-600">{e.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Sponsors() {
  return (
    <section id="sponsors" className="bg-navy-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our Partners" title="Sponsors" subtitle="Organisations supporting ICTWM 3.0." />
        {sponsors.length === 0 ? (
          <Reveal>
            <div className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-dashed border-eco-500/50 bg-white/70 px-6 py-14 text-center">
              <span className="flex h-20 w-20 animate-float items-center justify-center rounded-full bg-gradient-to-br from-eco-500 to-navy-700 text-white shadow-lg shadow-eco-700/30">
                <Handshake className="h-9 w-9" />
              </span>
              <h3 className="mt-6 font-display text-3xl font-bold text-navy-700 sm:text-4xl">Updating Soon</h3>
              <p className="mt-3 max-w-md text-slate-600">
                Sponsors for ICTWM 3.0 will be announced here shortly. Interested in sponsoring? Get in touch.
              </p>
              <a
                href={`mailto:${conference.email}?subject=${encodeURIComponent("Sponsorship – ICTWM 3.0")}`}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 font-semibold text-navy-900 shadow-md shadow-gold-500/30 transition hover:-translate-y-0.5 hover:bg-gold-400"
              >
                <Mail className="h-4 w-4" /> Become a Sponsor
              </a>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {sponsors.map((s, i) => (
              <Reveal key={s.name} delay={(i % 4) * 80}>
                <a
                  href={s.url ?? "#sponsors"}
                  target={s.url ? "_blank" : undefined}
                  rel={s.url ? "noopener noreferrer" : undefined}
                  className="flex h-32 items-center justify-center rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy-100 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  {s.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={s.logo} alt={s.name} className="max-h-full max-w-full object-contain" />
                  ) : (
                    <span className="text-center font-display font-semibold text-navy-700">{s.name}</span>
                  )}
                </a>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
