"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Mail, Phone, CalendarDays, MapPin, ChevronDown } from "lucide-react";
import { conference, navLinks, type NavLink } from "@/lib/siteData";

/** Is this menu item the one to highlight? Section links match the section in view on the home page;
 *  page links (and dropdown parents) match the current path. */
function isActive(l: NavLink, pathname: string, activeSection: string) {
  const own = (href: string) =>
    href.startsWith("/#") ? pathname === "/" && activeSection === href.slice(1) : pathname === href;
  return own(l.href) || (l.children ?? []).some((c) => own(c.href));
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = navLinks
      .flatMap((l) => [l.href, ...(l.children ?? []).map((c) => c.href)])
      .filter((h) => h.startsWith("/#"))
      .map((h) => document.getElementById(h.slice(2)))
      .filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      {/* Top info strip */}
      <div className="hidden bg-navy-900 text-xs text-navy-100 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 text-gold-500" /> {conference.dates}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-gold-500" /> {conference.venueShort}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href={`mailto:${conference.email}`} className="flex items-center gap-1.5 hover:text-gold-400">
              <Mail className="h-3.5 w-3.5 text-gold-500" /> {conference.email}
            </a>
            <a href={`tel:${conference.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5 hover:text-gold-400">
              <Phone className="h-3.5 w-3.5 text-gold-500" /> {conference.phone}
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-navy-100 bg-white/95 shadow-lg shadow-navy-900/5 backdrop-blur"
            : "border-transparent bg-white"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 xl:gap-3">
          <a href="/#home" className="flex min-w-0 items-center gap-3">
            <Image
              src="/images/iitr-logo.svg"
              alt="IIT Roorkee logo"
              width={80}
              height={80}
              priority
              className="h-14 w-14 shrink-0 sm:h-[72px] sm:w-[72px]"
            />
            <span className="hidden h-10 w-px bg-navy-100 sm:block" />
            <Image
              src="/images/conference-logo.svg"
              alt="ICTWM 3.0 logo"
              width={44}
              height={44}
              className="hidden h-10 w-10 shrink-0 sm:block"
            />
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-base font-bold text-navy-700 sm:text-lg">
                {conference.shortName}
              </span>
              <span className="block truncate text-[11px] font-medium text-slate-500 sm:text-xs">
                IIT Roorkee · {conference.dates}
              </span>
            </span>
          </a>

          <nav className="hidden shrink-0 items-center xl:flex" aria-label="Main">
            {navLinks.map((l) => {
              const on = isActive(l, pathname, active);
              const cls = `relative flex items-center gap-0.5 rounded-md px-2 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                on ? "text-navy-700" : "text-slate-600 hover:text-navy-700"
              }`;
              const underline = (
                <span
                  className={`absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gold-500 transition-transform duration-300 ${
                    on ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              );
              if (!l.children) {
                return (
                  <a key={l.href} href={l.href} className={cls}>
                    {l.label}
                    {underline}
                  </a>
                );
              }
              return (
                <div key={l.href} className="group relative">
                  <a href={l.href} className={cls} aria-haspopup="true">
                    {l.label}
                    <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
                    {underline}
                  </a>
                  <div className="invisible absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-2xl shadow-navy-900/15 ring-1 ring-navy-100">
                      {l.children.map((c) => (
                        <a
                          key={c.href}
                          href={c.href}
                          className={`block rounded-xl px-4 py-3 transition hover:bg-eco-50 ${
                            pathname === c.href ? "bg-eco-50" : ""
                          }`}
                        >
                          <span className="block text-sm font-semibold text-navy-700">{c.label}</span>
                          {c.note && <span className="block text-xs text-slate-500">{c.note}</span>}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={conference.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold whitespace-nowrap xl:px-4 text-navy-900 shadow-md shadow-gold-500/30 transition hover:-translate-y-0.5 hover:bg-gold-400 sm:inline-block"
            >
              Register Now
            </a>
            <button
              onClick={() => setOpen(true)}
              className="rounded-lg p-2 text-navy-700 hover:bg-navy-50 xl:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] bg-navy-950/60 backdrop-blur-sm transition-opacity xl:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-[82%] max-w-sm flex-col bg-navy-900 text-white shadow-2xl transition-transform duration-300 xl:hidden ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between border-b border-white/10 p-4">
          <span className="font-display text-lg font-bold text-gold-500">{conference.shortName}</span>
          <button onClick={() => setOpen(false)} className="rounded-lg p-2 hover:bg-white/10" aria-label="Close menu">
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-4" aria-label="Mobile">
          {navLinks.map((l) => {
            const on = isActive(l, pathname, active);
            const cls = `block flex-1 rounded-lg px-4 py-3 text-base font-medium transition ${
              on ? "bg-white/10 text-gold-400" : "text-navy-100 hover:bg-white/5"
            }`;
            if (!l.children) {
              return (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className={cls}>
                  {l.label}
                </a>
              );
            }
            const expanded = mobileSub === l.href;
            return (
              <div key={l.href}>
                <div className="flex items-center">
                  <a href={l.href} onClick={() => setOpen(false)} className={cls}>
                    {l.label}
                  </a>
                  <button
                    onClick={() => setMobileSub(expanded ? null : l.href)}
                    className="rounded-lg p-3 text-navy-100 hover:bg-white/5"
                    aria-label={`${expanded ? "Hide" : "Show"} ${l.label} pages`}
                    aria-expanded={expanded}
                  >
                    <ChevronDown className={`h-5 w-5 transition-transform ${expanded ? "rotate-180" : ""}`} />
                  </button>
                </div>
                {expanded && (
                  <div className="mb-2 ml-4 border-l border-white/10 pl-2">
                    {l.children.map((c) => (
                      <a
                        key={c.href}
                        href={c.href}
                        onClick={() => setOpen(false)}
                        className={`block rounded-lg px-4 py-2.5 text-sm transition ${
                          pathname === c.href ? "text-gold-400" : "text-navy-100/90 hover:bg-white/5"
                        }`}
                      >
                        {c.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <div className="border-t border-white/10 p-4">
          <a
            href={conference.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="block rounded-full bg-gold-500 py-3 text-center font-semibold text-navy-900"
          >
            Register Now
          </a>
          <p className="mt-3 text-center text-xs text-navy-100/70">{conference.dates} · IIT Roorkee</p>
        </div>
      </aside>
    </>
  );
}
