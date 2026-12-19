import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Pause, Play } from "lucide-react";
import { appCatalogue, flagships, fullApps, type Flagship } from "./showcase";
import { FeaturedAdSection, SocialSection, WebsitesSection } from "./pages/WorkPage";
import { ToolboxSection } from "./pages/ToolsPage";
import { AgentsSection, ServicesList } from "./pages/ServicesPage";
import SattariShowcase from "./pages/SattariShowcase";
import Pricing from "./PricingSection";
import PluginsSection from "./PluginsSection";
import { caseStudies, showreelChapters } from "./cases";
import { engagementTypes, families, process } from "./services";
import { appCounts, clientCount, entry } from "./registry";
import { capabilities, experience, skills } from "./data/projects";
import { DeviceVideo, Kicker, LaptopFrame, LazyVideo, PhoneFrame, SectionHead, StatusBadge } from "./ui";
import { EASE, bentoSpans } from "./lib";

/*
 * Homepage, in order: Hero → 01 Music plugins → 02 Sattari Music → skills marquee → showreel →
 * 03 Selected work → 04 Evidence → 05 Social & messaging → 06 Free tools → 07 Websites → all-work band →
 * 08 AI video & art → 09 Local AI agents → 10 Expertise → Services & packages → 11 Services → 12 Process → 13 About.
 * 14 Contact is rendered by App.
 */

// Soft background glow. CSS keyframes on the compositor (no JS animation loop); paused for reduced motion.
function HeroGlow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="glow-blob glow-a absolute -right-32 top-10 h-[34rem] w-[34rem] rounded-full opacity-40 blur-3xl" style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 55%, transparent), transparent 65%)" }} />
      <div className="glow-blob glow-b absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full opacity-25 blur-3xl" style={{ background: "radial-gradient(circle, #ff7ad9, transparent 65%)" }} />
    </div>
  );
}

const fullAppSlug: Record<string, string> = { librarian: "librarian", form: "form-studio", luma: "luma-studio", hole: "hole", stemdeck: "stemdeck" };

// Full-app ids that differ from their registry ids.
const fullAppReg: Record<string, string> = { form: "form-studio", luma: "luma-studio" };

// Only numbers that can be checked: test counts are from each repository's suite.
const proofStats = [
  { v: "1,500+", k: "automated tests in Form Studio" },
  { v: "1,370", k: "automated tests in Sattari Music" },
  { v: "1,200+", k: "automated tests in Luma Studio" },
  { v: String(clientCount), k: "live client & brand projects" }
];

const clientWork = [
  { id: "sattari", name: "Sattari Music", line: "Store, booking, Stripe & local SEO", href: "/work/sattari" },
  { id: "synthesis", name: "Synthesis", line: "3D showroom & store", href: "/work/synthesis" },
  { id: "breakthyrule-eden", name: "BREAKTHYRULE Eden", line: "Explorable 3D brand world", href: "/work/breakthyrule-eden" },
  { id: "nasiri-team", name: "Nasiri Team Realty", line: "Real estate listings site", href: "https://nasiriteam.netlify.app" },
  { id: "hamdam-care", name: "Hamdam Care", line: "Caregiving service site", href: "https://myhamdam.com" },
  { id: "healthcore", name: "HealthCore", line: "Clinic network site", href: "https://armonon.github.io/healthcore-public-website" }
];

function Evidence() {
  const [active, setActive] = useState(0);
  const [shot, setShot] = useState<number | null>(null);
  const app = fullApps[active];
  return (
    <section id="evidence" className="px-3 py-10 sm:px-6 md:py-16">
      <div className="mx-auto max-w-[1360px] overflow-hidden rounded-[32px] bg-band px-5 py-12 text-band-fg sm:px-10 md:py-16 lg:px-14">
        <div className="flex flex-col gap-6 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker className="text-band-muted">
              <span className="text-accent">04</span>
              <span className="mx-2 opacity-40">/</span>
              Evidence
            </Kicker>
            <h2 className="mt-5 max-w-[16ch] text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
              Not mockups. <span className="font-serif font-normal italic text-accent">Real software,</span> verified.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-band-muted">
            Recordings of the running apps, test counts taken from their repositories, and client sites you can open today. Design, engine, AI and deployment are all by me.
          </p>
        </div>

        <dl className="mb-12 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-band-line bg-band-line md:grid-cols-4">
          {proofStats.map((s) => (
            <div key={s.k} className="flex flex-col-reverse justify-end bg-band p-5 md:p-6">
              <dt className="mt-2 text-[13.5px] leading-snug text-band-muted">{s.k}</dt>
              <dd className="text-[clamp(1.9rem,3.6vw,2.8rem)] font-semibold leading-none tracking-[-0.04em] text-band-fg">{s.v}</dd>
            </div>
          ))}
        </dl>

        <div id="full-apps" className="scroll-mt-24">
          <Kicker className="mb-4 text-band-muted">Full apps · recorded live</Kicker>

        {/* app tabs */}
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
          {fullApps.map((a, i) => (
            <button
              key={a.id}
              onClick={() => {
                setActive(i);
                setShot(null);
              }}
              aria-pressed={i === active}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-[14px] transition-colors ${i === active ? "border-accent bg-accent text-[#111110]" : "border-band-line text-band-muted hover:border-band-fg/40 hover:text-band-fg"}`}
            >
              {a.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={app.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12"
          >
            {/* stage */}
            <div className="relative">
              {app.phone && shot === null && (
                <div className="mx-auto w-[64%] max-w-[260px] sm:hidden">
                  <PhoneFrame url={app.live.replace("https://", "").replace(/\/$/, "")}>
                    <DeviceVideo src={app.phone.video} poster={app.phone.poster} className="h-full w-full object-cover object-top" />
                  </PhoneFrame>
                </div>
              )}
              <div className={app.phone ? `lg:pr-[18%] ${shot === null ? "hidden sm:block" : ""}` : ""}>
                <LaptopFrame url={app.live.replace("https://", "")}>
                  {shot !== null ? (
                    <img src={app.shots[shot].src} alt={app.shots[shot].label} className="h-full w-full object-cover object-top" />
                  ) : app.phone && app.video === app.phone.video ? (
                    <img loading="lazy" src={app.poster} alt={`${app.name} on desktop`} className="h-full w-full object-cover object-top" />
                  ) : (
                    <DeviceVideo src={app.video} poster={app.poster} className="h-full w-full object-cover object-top" />
                  )}
                </LaptopFrame>
              </div>
              {app.phone && (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
                  className="absolute -bottom-6 right-0 hidden w-[30%] max-w-[230px] sm:block"
                >
                  <PhoneFrame url={app.live.replace("https://", "").replace(/\/$/, "")}>
                    <DeviceVideo src={app.phone.video} poster={app.phone.poster} className="h-full w-full object-cover object-top" />
                  </PhoneFrame>
                </motion.div>
              )}
              {/* screenshot strip */}
              <div className={`mt-6 flex gap-2 overflow-x-auto pb-1 ${app.phone ? "sm:pr-[32%]" : ""}`}>
                <button
                  onClick={() => setShot(null)}
                  className={`shrink-0 rounded-xl border px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors ${shot === null ? "border-accent text-accent" : "border-band-line text-band-muted hover:text-band-fg"}`}
                >
                  ▶ {app.phone ? <><span className="sm:hidden">Phone</span><span className="hidden sm:inline">Desktop</span></> : "Live clip"}
                </button>
                {app.shots.map((sh, i) => (
                  <button
                    key={sh.src}
                    onClick={() => setShot(i)}
                    title={sh.label}
                    aria-label={`Show screenshot: ${sh.label}`}
                    className={`h-12 w-20 shrink-0 overflow-hidden rounded-lg border transition-colors ${shot === i ? "border-accent" : "border-band-line opacity-70 hover:opacity-100"}`}
                  >
                    <img src={sh.src} alt={sh.label} loading="lazy" className="h-full w-full object-cover object-top" />
                  </button>
                ))}
              </div>
            </div>

            {/* details */}
            <div className="self-center">
              <div className="flex flex-wrap items-center gap-3"><Kicker className="text-accent">{app.kind}</Kicker><StatusBadge id={fullAppReg[app.id] ?? app.id} tone="band" /></div>
              <h3 className="mt-3 text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1] tracking-[-0.04em]">{app.name}</h3>
              <p className="mt-4 text-[15.5px] leading-relaxed text-band-muted">{app.pitch}</p>
              <ul className="mt-6 space-y-2.5">
                {app.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[14.5px] text-band-fg/90">
                    <Check size={15} className="mt-0.5 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <Kicker className="text-band-muted">What I built</Kicker>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {app.layers.map((l) => (
                    <span key={l} className="rounded-full border border-band-line px-3 py-1 font-mono text-[11px] text-band-fg/80">
                      {l}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href={app.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[14.5px] font-medium text-[#111110] transition-transform hover:-translate-y-0.5">
                  Open {app.name} <ArrowUpRight size={15} />
                </a>
                {fullAppSlug[app.id] && (
                  <a href={`/work/${fullAppSlug[app.id]}`} className="inline-flex items-center gap-2 rounded-full border border-band-line px-6 py-3 text-[14.5px] font-medium text-band-fg transition-colors hover:border-band-fg/50">
                    Case study
                  </a>
                )}
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-band-muted">{app.platforms}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        </div>

        <div className="mt-16 border-t border-band-line pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <Kicker className="text-band-muted">Client &amp; brand sites · open them live</Kicker>
            <a href="/work#websites" className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent hover:underline">All websites →</a>
          </div>
          <ul className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-[18px] border border-band-line bg-band-line sm:grid-cols-2 lg:grid-cols-3">
            {clientWork.map((c) => {
              const ext = c.href.startsWith("http");
              return (
                <li key={c.name} className="bg-band">
                  <a href={c.href} {...(ext ? { target: "_blank", rel: "noreferrer" } : {})} className="group flex h-full items-center justify-between gap-4 p-5 transition-colors hover:bg-white/[0.04]">
                    <span>
                      <span className="flex flex-wrap items-center gap-2 text-[16px] font-semibold tracking-[-0.01em]">
                        {c.name}
                        <StatusBadge id={c.id} tone="band" />
                      </span>
                      <span className="mt-1 block text-[13.5px] text-band-muted">{c.line}</span>
                    </span>
                    <ArrowUpRight size={16} className="shrink-0 text-band-muted transition-colors group-hover:text-accent" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ShowreelSection() {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  const [armed, setArmed] = useState(false);
  const [t, setT] = useState(0);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(!reduce);
  if (inView && !armed) setArmed(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || !armed) return;
    el.muted = true;
    el.playsInline = true;
    if (inView && playing) el.play().catch(() => {});
    else el.pause();
  }, [inView, armed, playing]);
  const chapter = [...showreelChapters].reverse().find((c) => t >= c.t) ?? showreelChapters[0];
  const ci = showreelChapters.indexOf(chapter);
  return (
    <section id="reel" className="px-3 pb-10 sm:px-6">
      <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[28px] bg-[#0d0d0c]">
        <video
          ref={ref}
          src={armed ? "/videos/showreel.mp4" : undefined}
          poster="/photos/showreel-poster.jpg"
          muted
          loop
          playsInline
          preload="none"
          onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
          aria-label="Showreel of apps, websites and AI media"
          className="block aspect-[4/3] w-full object-cover sm:aspect-[16/9] md:aspect-[21/9]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
        <div className="absolute left-4 top-4 flex items-center gap-2 sm:left-6 sm:top-6">
          <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#111110]">Showreel</span>
          <button onClick={() => setPlaying((v) => !v)} aria-label={playing ? "Pause showreel" : "Play showreel"} className="grid h-8 w-8 place-items-center rounded-full bg-black/55 text-white backdrop-blur hover:bg-black">
            {playing ? <Pause size={14} /> : <Play size={14} />}
          </button>
        </div>
        <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
          <AnimatePresence mode="wait">
            <motion.a
              key={chapter.label + chapter.t}
              href={`/work/${chapter.slug}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="inline-block text-white"
            >
              <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">{chapter.sub}</div>
              <div className="mt-1 text-[clamp(1.6rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em]">{chapter.label} <span className="text-white/50">→</span></div>
            </motion.a>
          </AnimatePresence>
          <div className="mt-4 flex gap-1">
            {showreelChapters.map((c, n) => (
              <button
                key={c.t}
                onClick={() => {
                  if (ref.current) ref.current.currentTime = c.t + 0.05;
                  setT(c.t + 0.05);
                }}
                aria-label={c.label}
                className="group flex h-8 flex-1 items-center"
              >
                <span className={`block h-[3px] w-full rounded-full transition-colors ${n < ci ? "bg-white/70" : n === ci ? "bg-accent" : "bg-white/25 group-hover:bg-white/50"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section id="process" className="border-t border-line px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead
          n="12"
          kicker="Process"
          title={<>Clear steps, <span className="font-serif font-normal italic">visible</span> progress.</>}
          aside="You always know what's being built, what it costs and when it lands."
        />
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-line bg-line md:grid-cols-4">
          {process.map((step) => (
            <div key={step.k} className="bg-surface p-7">
              <span className="font-mono text-[12px] text-accent-ink">{step.k}</span>
              <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-ink">{step.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{step.body}</p>
            </div>
          ))}
        </div>
        <div className="rail mt-10 grid grid-cols-1 gap-3 md:grid-cols-3">
          {engagementTypes.map((type) => (
            <div key={type.title} className="rounded-[20px] border border-line p-6">
              <Kicker className="text-accent-ink">Engagement</Kicker>
              <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-ink">{type.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{type.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hero({ scrollTo }: { scrollTo: (id: string) => void }) {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate border-b border-line px-5 sm:px-8">
      <HeroGlow />
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 py-10 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:py-20">
        <div>
          <Kicker className="text-accent-ink">Armon Nasiri · Design & development</Kicker>
          <h1 id="hero-title" className="mt-6 text-[clamp(3.2rem,6vw,6rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-ink">
            Websites<br />
            <span className="font-serif font-normal italic text-accent-ink">&amp; apps.</span><br />
            Built for you.
          </h1>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted sm:text-[19px]">
            Get your business online or bring your app idea to life. I design and build websites, online stores, and custom apps for small businesses and creators.
          </p>
          <p className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[18px] bg-accent px-5 py-4 text-[17px] font-semibold tracking-[-0.01em] text-[#111110]">
            <span>Websites</span>
            <span aria-hidden className="opacity-40">·</span>
            <span>Online stores</span>
            <span aria-hidden className="opacity-40">·</span>
            <span>Custom apps</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollTo("pricing"); }} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-bg transition-opacity hover:opacity-85">
              Explore packages <ArrowDown size={17} aria-hidden />
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo("contact"); }} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-6 py-3.5 text-[15px] font-medium text-ink transition-colors hover:border-ink">
              Tell me your idea <ArrowUpRight size={17} aria-hidden />
            </a>
          </div>
          <p className="mt-5 text-[13px] text-muted">Los Angeles &amp; remote · Every project quoted to its scope</p>
        </div>
        <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollTo("pricing"); }} aria-label="Explore website and app packages" className="block overflow-hidden rounded-[24px] border border-line bg-[#f3f2ec] shadow-[0_28px_70px_-40px_rgba(0,0,0,0.4)] sm:rounded-[32px]">
          <img
            src="/photos/services/websites-apps-showcase-1254.webp"
            srcSet="/photos/services/websites-apps-showcase-520.webp 520w, /photos/services/websites-apps-showcase-800.webp 800w, /photos/services/websites-apps-showcase-1254.webp 1254w"
            sizes="(min-width: 1024px) 720px, calc(100vw - 40px)"
            width={1254}
            height={820}
            fetchPriority="high"
            decoding="async"
            alt="Websites and apps by Armon Nasiri: Sattari Music, Librarian and Luma Studio. Let's build your idea at armonnasiri.com."
            className="block h-auto w-full"
          />
        </a>
      </div>
    </section>
  );
}

function WorkCard({ item, index, span }: { item: Flagship; index: number; span: string }) {
  const big = span.includes("col-span-4");
  const reg = entry(item.slug);
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: EASE, delay: (index % 2) * 0.06 }}
      className={`group relative flex flex-col overflow-hidden rounded-[24px] border border-line bg-surface transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_40px_80px_-40px_rgba(0,0,0,0.45)] ${span}`}
    >
      <div className={`relative overflow-hidden bg-[#1a1714] ${big ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        {item.media.video ? (
          <LazyVideo src={item.media.video} poster={item.media.image} label={`${item.title}, recorded live`} className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]" />
        ) : (
          <img src={item.media.image} alt={`${item.title} screenshot`} loading="lazy" decoding="async" width={1280} height={800} className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]" />
        )}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-4">
          <span className="min-w-0 truncate rounded-full bg-black/60 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white backdrop-blur-md">{item.service}</span>
          <StatusBadge id={item.slug} tone="dark" />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <Kicker className="text-accent-ink">{item.role}</Kicker>
        <h3 className={`mt-2 font-semibold leading-tight tracking-[-0.03em] text-ink ${big ? "text-[2rem]" : "text-[1.6rem]"}`}>
          <a href={`/work/${item.slug}`} className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none">
            {item.title}
          </a>
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.hook}</p>
        <p className="mt-4 flex items-start gap-2 text-[13.5px] text-ink/80">
          <Check size={15} className="mt-0.5 shrink-0 text-accent-ink" />
          {item.proof}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[13.5px] font-medium text-bg">
            Read the case study <ArrowUpRight size={14} />
          </span>
          {reg?.live && (
            <a href={reg.live} target="_blank" rel="noreferrer" className="relative z-20 inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-5 py-2.5 text-[13.5px] font-medium text-ink transition-colors hover:border-ink">
              Open it live <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function SelectedWork() {
  return (
    <section id="work" className="border-t border-line px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead
          n="03"
          kicker="Selected work"
          title={
            <>
              Six projects, <span className="font-serif font-normal italic">concept</span> to launch.
            </>
          }
          aside={<>Client launches, products in public beta and one private build, each labelled with its real status. Every card opens a full case study.</>}
        />
        <div className="rail grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {flagships.map((item, i) => (
            <WorkCard key={item.slug} item={item} index={i} span={bentoSpans[i % bentoSpans.length]} />
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-4 rounded-[22px] border border-line p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15.5px] text-ink">
            Plus {appCounts.total} apps and tools, client websites, plugins and AI media.
          </p>
          <div className="flex flex-wrap gap-2">
            <a href="/work" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-bg hover:opacity-85">
              All work <ArrowUpRight size={14} />
            </a>
            <a href="/apps" className="inline-flex min-h-11 items-center rounded-full border border-line px-5 py-2.5 text-[14px] font-medium text-ink hover:border-ink">
              App catalogue
            </a>
            <a href="/tools" className="inline-flex min-h-11 items-center rounded-full border border-line px-5 py-2.5 text-[14px] font-medium text-ink hover:border-ink">
              Free tools
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section id="expertise" className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead
          n="10"
          kicker="Expertise"
          title={
            <>
              Three disciplines, <span className="font-serif font-normal italic">one</span> builder.
            </>
          }
          aside={<>Design, engineering and AI from one person, so nothing gets lost between agencies. Each area links to work that shows it.</>}
        />
        <div className="rail grid grid-cols-1 gap-3 md:grid-cols-3">
          {families.map((f) => (
            <article key={f.id} id={`expertise-${f.id}`} className="flex flex-col rounded-[22px] border border-line bg-surface p-7">
              <Kicker className="text-accent-ink">{f.kicker}</Kicker>
              <h3 className="mt-4 text-[1.6rem] font-semibold leading-tight tracking-[-0.025em] text-ink">{f.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{f.line}</p>
              <ul className="mt-5 space-y-2">
                {f.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-[14px] text-ink/85">
                    <Check size={15} className="mt-0.5 shrink-0 text-accent-ink" />
                    {it}
                  </li>
                ))}
              </ul>
              <div className="mt-auto border-t border-line pt-5">
                <Kicker>See it in</Kicker>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {f.proof.map((pr) => (
                    <a key={pr.href} href={pr.href} className="inline-flex min-h-9 items-center rounded-full border border-line px-3 py-1.5 text-[12.5px] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bg">
                      {pr.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-[15px] text-muted">
          Engagement types, deliverables and local AI agent setup are on the{" "}
          <a href="/services" className="text-ink underline decoration-accent decoration-2 underline-offset-4 hover:decoration-ink">
            services page
          </a>
          .
        </p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-t border-line px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <Kicker>
              <span className="text-accent-ink">13</span>
              <span className="mx-2 text-line">/</span>
              About
            </Kicker>
            <h2 className="mt-6 text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
              A designer who <span className="font-serif font-normal italic">engineers</span>, and an engineer who <span className="font-serif font-normal italic">designs</span>.
            </h2>
            <div className="mt-8 max-w-[34rem] space-y-5 text-[16px] leading-relaxed text-muted">
              <p>
                I&rsquo;m Armon Nasiri, based in Los Angeles. Most projects need a brand, a site, some media and software
                that ties it together. That usually means several vendors and a lot of lost context. I do all of it, so
                the look, the code and the AI come from one plan.
              </p>
              <p>
                The range is there to inspect: a production music store with Stripe checkout, a CAD application on Open
                CASCADE, an image editor with a Rust compositor and on-device AI, audio plugins, explorable three.js
                worlds and a private agent that operates a Mac.
              </p>
              <p>
                Tools should feel powerful and calm, run on your own device where they can, and say honestly what they
                can and can&rsquo;t do yet. That is how thecreateco, my studio, builds them.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/hire" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-6 py-3 text-[14.5px] font-medium text-ink transition-colors hover:border-ink">
                For engineering teams <ArrowUpRight size={15} />
              </a>
              <a href="https://github.com/armonon" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-6 py-3 text-[14.5px] font-medium text-ink transition-colors hover:border-ink">
                GitHub <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="rail grid grid-cols-1 gap-3 self-start sm:grid-cols-2">
            {capabilities.map((cap) => (
              <div key={cap.title} className="rounded-[20px] border border-line bg-surface p-7">
                <Kicker className="text-accent-ink">{cap.kicker}</Kicker>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-ink">{cap.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{cap.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-x-12 border-t border-line lg:grid-cols-3">
            {experience.map((item) => (
              <div key={item.role + item.org} className="border-b border-line py-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">{item.role}</h3>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-serif text-xl italic text-accent-ink hover:underline">
                      {item.org} <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <span className="font-serif text-xl italic text-muted">{item.org}</span>
                  )}
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.body}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((t) => (
                    <span key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}

// The original skills marquee (CSS-only; pauses on hover and stops for reduced motion).
function SkillsMarquee() {
  return (
    <section aria-label="Tools and languages" className="marquee-pause overflow-hidden py-7">
      <p className="sr-only">{skills.join(", ")}</p>
      <div aria-hidden className="marquee-mask">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...skills, ...skills].map((skill, i) => (
            <span key={i} className="flex items-center gap-8 font-serif text-[26px] italic text-faint">
              {skill}
              <span className="not-italic text-accent-ink">✳</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// "There's more": case studies, the app catalogue and every build, one tap away.
function AllWorkBand() {
  return (
    <section aria-label="More work" className="px-5 pb-16 pt-4 sm:px-8">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-3 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col justify-center rounded-[22px] border border-line p-7">
          <Kicker className="text-accent-ink">There&rsquo;s more</Kicker>
          <p className="mt-3 text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">
            {caseStudies.length} case studies, {appCatalogue.length} apps and every build.
          </p>
        </div>
        <a href="/work" className="group flex min-h-36 flex-col justify-between rounded-[22px] bg-ink p-7 text-bg">
          <Kicker className="text-accent">Case studies</Kicker>
          <span className="mt-8 flex items-end justify-between text-[1.6rem] font-semibold tracking-[-0.03em]">
            All work <ArrowUpRight aria-hidden className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </span>
        </a>
        <a href="/apps" className="group flex min-h-36 flex-col justify-between rounded-[22px] bg-accent p-7 text-[#111110]">
          <Kicker className="text-[#111110]/70">Catalogue</Kicker>
          <span className="mt-8 flex items-end justify-between text-[1.6rem] font-semibold tracking-[-0.03em]">
            All {appCatalogue.length} apps <ArrowUpRight aria-hidden className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </span>
        </a>
      </div>
    </section>
  );
}

export default function Home({ scrollTo, onSelectPackage, openProject }: { scrollTo: (id: string) => void; onSelectPackage: (id: string) => void; openProject: (id: string) => void }) {
  const inquire = () => scrollTo("contact");
  return (
    <>
      <Hero scrollTo={scrollTo} />
      <PluginsSection n="01" />
      <SattariShowcase n="02" id="sattari" kicker="Case study · Sattari Music" onInquire={inquire} />
      <SkillsMarquee />
      <ShowreelSection />
      <SelectedWork />
      <Evidence />
      <SocialSection n="05" />
      <ToolboxSection n="06" as="h2" />
      <WebsitesSection n="07" onInquire={inquire} />
      <AllWorkBand />
      <FeaturedAdSection n="08" onOpenProject={openProject} onInquire={inquire} />
      <AgentsSection n="09" id="agents" onInquire={inquire} />
      <Expertise />
      <Pricing onSelectPackage={onSelectPackage} />
      <ServicesList n="11" id="services" onOpenProject={openProject} onInquire={inquire} />
      <ProcessSection />
      <About />
    </>
  );
}
