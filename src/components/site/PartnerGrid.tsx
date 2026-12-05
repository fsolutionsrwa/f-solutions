import { useCachedData } from "@/lib/query";
import { normalizePartner, partnersQuery } from "@/lib/data";
import { Reveal } from "./Reveal";

export function PartnerGrid({ detailed = false }: { detailed?: boolean }) {
  const { data = [] } = useCachedData(partnersQuery);
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {data.map((rawPartner, i) => {
        const p = normalizePartner(rawPartner);
        return (
          <Reveal key={p.id} delay={i * 90}>
            <div className="lux-card group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card p-6">
              <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-linear-to-r from-health via-accent to-agro transition-transform duration-500 group-hover:scale-x-100" />
              <div className="flex h-20 items-center transition-transform duration-300 group-hover:-translate-y-0.5">
                {p.logo_url ? (
                  <img
                    src={p.logo_url}
                    alt={`${p.name} logo`}
                    loading="lazy"
                    className="max-h-16 w-auto object-contain"
                  />
                ) : (
                  <span className="font-display text-2xl font-bold text-primary-deep">
                    {p.name}
                  </span>
                )}
              </div>
              {p.logo_url && <h3 className="font-semibold text-primary-deep">{p.name}</h3>}
              <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
              {detailed && p.website && (
                <a
                  href={p.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 text-sm font-semibold text-primary hover:underline"
                >
                  Visit website
                </a>
              )}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* Home-only variant: a dark "logo wall" with staggered tiles — visually distinct
   from the default card grid used on the Partners page. */
export function PartnerWall() {
  const { data = [] } = useCachedData(partnersQuery);
  return (
    <div className="partner-wall">
      {data.map((rawPartner, i) => {
        const p = normalizePartner(rawPartner);
        return (
          <Reveal key={p.id} delay={i * 70}>
            <div className={`partner-wall__tile ${i % 2 ? "partner-wall__tile--alt" : ""}`}>
              <span className="partner-wall__index" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="partner-wall__logo">
                {p.logo_url ? (
                  <img
                    src={p.logo_url}
                    alt={`${p.name} logo`}
                    loading="lazy"
                    className="max-h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <span className="font-display text-xl font-bold">{p.name}</span>
                )}
              </div>
              {p.logo_url && <h3 className="partner-wall__name">{p.name}</h3>}
              <p className="partner-wall__desc">{p.description}</p>
              {p.website && (
                <a
                  href={p.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 w-fit text-sm font-semibold text-white/90 underline-offset-4 hover:text-white hover:underline focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Visit website
                </a>
              )}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
