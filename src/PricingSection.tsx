import { ArrowUpRight, Check } from "lucide-react";
import { pricingNote, pricingPackages } from "./pricing";
import { Kicker } from "./ui";

export default function Pricing({ onSelectPackage }: { onSelectPackage: (id: string) => void }) {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-24 border-b border-line px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker className="text-accent-ink">Services & pricing</Kicker>
            <h2 id="pricing-title" className="mt-5 max-w-[17ch] text-[clamp(2.4rem,5vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
              A clear place <span className="font-serif font-normal italic text-accent-ink">to start.</span>
            </h2>
          </div>
          <p className="max-w-md text-[16px] leading-relaxed text-muted">Choose the package closest to your idea. We’ll confirm the pages, features, and deliverables together before the project starts.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {pricingPackages.map((offer, index) => (
            <article key={offer.id} className={`flex min-w-0 flex-col rounded-[24px] border p-6 sm:p-7 ${index === 0 ? "border-accent-ink/40 bg-accent/10" : "border-line bg-surface"}`}>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.13em] text-accent-ink">{offer.qualifier}</p>
              <h3 className="mt-4 text-[23px] font-semibold leading-tight tracking-[-0.025em] text-ink">{offer.title}</h3>
              <p className="mt-4 text-[clamp(2.8rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.045em] text-ink">{offer.price}</p>
              <p className="mt-5 text-[15px] leading-relaxed text-muted">{offer.description}</p>
              <ul className="mb-7 mt-5 space-y-3">
                {offer.includes.map((item) => <li key={item} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink/85"><Check size={16} aria-hidden className="mt-0.5 shrink-0 text-accent-ink" />{item}</li>)}
              </ul>
              <button onClick={() => onSelectPackage(offer.id)} aria-label={`Ask about ${offer.title}`} className="mt-auto inline-flex min-h-12 items-center justify-between gap-3 rounded-full bg-ink px-5 py-3 text-left text-[14px] font-medium text-bg transition-opacity hover:opacity-85">
                Discuss this package <ArrowUpRight size={17} aria-hidden className="shrink-0" />
              </button>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-4xl text-[13.5px] leading-relaxed text-muted">All prices in USD. {pricingNote}</p>
      </div>
    </section>
  );
}
