import {
  Scale, Recycle, Smartphone, MessagesSquare, Landmark, Handshake, BrainCircuit, RefreshCw, Coins, Wind, Users,
  CloudLightning, Lightbulb, Tractor, GraduationCap, PiggyBank, Microscope, FlaskConical, Zap, Factory, Rocket,
  Target, type LucideIcon,
} from "lucide-react";
import { themes, themesIntro, objectives, whoShouldAttend, type Theme } from "@/lib/siteData";
import { Reveal, SectionHeading } from "./ui";
import { WaveDivider } from "./WaterEffects";

const icons: Record<string, LucideIcon> = {
  Scale, Recycle, Smartphone, MessagesSquare, Landmark, Handshake, BrainCircuit, RefreshCw, Coins, Wind, Users,
  CloudLightning, Lightbulb, Tractor, GraduationCap, PiggyBank, Microscope, FlaskConical, Zap, Factory, Rocket,
};

const label = (i: number) => `THEME ${String(i + 1).padStart(2, "0")}`;

export function Themes() {
  return (
    <section id="themes" className="relative overflow-hidden bg-navy-900 pt-20 pb-32 sm:pt-24 sm:pb-36">
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 animate-float rounded-full bg-eco-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 animate-float rounded-full bg-gold-500/10 blur-3xl [animation-delay:-3s]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Conference Themes" title="Themes & Sub-themes" subtitle={themesIntro} light />
        <div className="flex flex-wrap justify-center gap-5">
          {themes.map((t, i) =>
            t.subThemes ? (
              <Reveal key={t.title} className="w-full">
                <FeaturedTheme theme={t} index={i} />
              </Reveal>
            ) : (
              <Reveal
                key={t.title}
                delay={(i % 3) * 110}
                className="flex w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.34px)]"
              >
                <ThemeCard theme={t} index={i} />
              </Reveal>
            )
          )}
        </div>
      </div>
      <WaveDivider color="#ffffff" />
    </section>
  );
}

function ThemeIcon({ name, large = false }: { name: string; large?: boolean }) {
  const Icon = icons[name] ?? Recycle;
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-eco-500 to-eco-700 text-white shadow-lg shadow-eco-700/40 transition duration-500 group-hover:scale-110 group-hover:animate-bob ${
        large ? "h-14 w-14" : "h-12 w-12"
      }`}
    >
      <Icon className={large ? "h-7 w-7" : "h-6 w-6"} />
    </span>
  );
}

function ThemeCard({ theme: t, index }: { theme: Theme; index: number }) {
  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition duration-500 ease-out hover:-translate-y-1.5 hover:border-gold-500/50 hover:bg-white/10 hover:shadow-2xl hover:shadow-eco-700/20">
      <div className="water-fill" />
      <div className="relative flex items-center gap-4">
        <ThemeIcon name={t.icon} />
        <div>
          <span className="text-xs font-bold tracking-wider text-gold-500">{label(index)}</span>
          <h3 className="font-display text-lg leading-snug font-semibold text-white">{t.title}</h3>
        </div>
      </div>
      <p className="relative mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-navy-100">
        {t.description}
      </p>
    </article>
  );
}

function FeaturedTheme({ theme: t, index }: { theme: Theme; index: number }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-gold-500/30 bg-gradient-to-br from-white/10 via-white/5 to-eco-600/10 p-6 backdrop-blur transition duration-500 hover:border-gold-500/60 sm:p-8">
      <div className="water-fill" />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-8">
        <div className="flex items-start gap-4 lg:w-2/5">
          <ThemeIcon name={t.icon} large />
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-gold-500">
              {label(index)}
              <span className="rounded-full bg-gold-500/15 px-2 py-0.5 text-[10px] text-gold-400">FOCUS THEME</span>
            </span>
            <h3 className="mt-1 font-display text-xl leading-snug font-bold text-white sm:text-2xl">{t.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-navy-100 sm:text-base">{t.description}</p>
          </div>
        </div>
        <ul className="grid flex-1 gap-3 sm:grid-cols-2">
          {t.subThemes!.map((s, j) => (
            <li
              key={s.title}
              className="rounded-xl border border-white/10 bg-navy-950/40 p-4 transition duration-300 hover:-translate-y-1 hover:border-eco-500/60 hover:bg-navy-950/60"
            >
              <p className="flex items-center gap-2 font-display text-sm font-semibold text-gold-400">
                <span className="text-[11px] text-eco-500">{index + 1}.{j + 1}</span>
                {s.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-100">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function ObjectivesAudience() {
  return (
    <section id="objectives" className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Why we meet" title="Objectives" center={false} />
          <ol className="-mt-4 space-y-4">
            {objectives.map((o, i) => (
              <Reveal key={i} delay={i * 80}>
                <li className="flex gap-4 rounded-xl border border-navy-100 bg-navy-50/60 p-4 transition hover:border-eco-500 hover:bg-eco-50">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-700 font-display text-sm font-bold text-gold-500">
                    {i + 1}
                  </span>
                  <p className="text-slate-700">{o}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <div>
          <SectionHeading eyebrow="Participants" title="Who Should Attend?" center={false} />
          <div className="-mt-4 grid gap-3 sm:grid-cols-2">
            {whoShouldAttend.map((w, i) => (
              <Reveal key={w} delay={i * 60}>
                <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-eco-50 to-white p-4 shadow-sm ring-1 ring-eco-100 transition hover:shadow-md">
                  <Users className="h-5 w-5 shrink-0 text-eco-600" />
                  <span className="font-medium text-navy-800">{w}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-6 flex items-start gap-4 rounded-2xl bg-navy-700 p-6 text-white">
              <Target className="h-8 w-8 shrink-0 text-gold-500" />
              <p className="text-sm leading-relaxed text-navy-100">
                <span className="font-semibold text-white">Why attend? </span>
                Network with global experts, present your research to a multidisciplinary audience, discover
                deployable technologies and shape the policy conversation on India&apos;s circular-economy transition.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
