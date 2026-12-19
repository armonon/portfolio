import { ArrowUpRight } from "lucide-react";
import { MUSIC_URL, plugins } from "./plugins";
import { Kicker, SectionHead, StatusBadge } from "./ui";

// thecreatingco music plugins: every plugin window, what it does, version, formats and a link to its page.
export default function PluginsSection({ n, id = "plugins" }: { n?: string; id?: string }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead
          n={n}
          kicker="Music plugins · thecreatingco"
          title={
            <>
              {plugins.length} plugins, <span className="font-serif font-normal italic">free</span> while we test.
            </>
          }
          aside={<>Vocal tools, synths, grooveboxes and sequencers for Mac, in Audio Unit and VST3. Every one is a real download from thecreatingco.com.</>}
        />
        <ul className="rail grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {plugins.map((p) => (
            <li key={p.id} className="min-w-0">
              <a href={p.href} target="_blank" rel="noreferrer" className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-34px_rgba(0,0,0,0.45)]">
                <div className="relative grid aspect-[3/2] place-items-center overflow-hidden bg-[#141312] p-3">
                  <img src={p.image} alt={`${p.name} plugin window`} width={p.w} height={p.h} loading="lazy" decoding="async" className="max-h-full w-auto max-w-full rounded-md object-contain transition-transform duration-700 group-hover:scale-[1.03]" />
                  <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-white backdrop-blur">{p.label}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">{p.name}</h3>
                    <StatusBadge id={p.id} />
                  </div>
                  <p className="mt-1 text-[14px] font-medium text-ink/80">{p.role}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{p.body}</p>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
                      {p.version && <>v{p.version} · </>}
                      {p.formats}
                    </span>
                    <ArrowUpRight size={15} aria-hidden className="shrink-0 text-muted transition-colors group-hover:text-ink" />
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-4 rounded-[22px] border border-line p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Kicker className="text-accent-ink">All plugins</Kicker>
            <p className="mt-2 text-[15.5px] text-ink">Screenshots, downloads and install notes for each plugin are on thecreatingco.com.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="/work/music-plugins" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-bg hover:opacity-85">
              Plugin walkthrough <ArrowUpRight size={14} aria-hidden />
            </a>
            <a href={MUSIC_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-5 py-2.5 text-[14px] font-medium text-ink hover:border-ink">
              thecreatingco.com/music <ArrowUpRight size={14} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
