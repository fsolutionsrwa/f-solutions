import { useEffect, useRef, type ReactNode } from "react";
import { TickerWord } from "./Story3D";
import { Sprout, Mail, Phone, MapPin } from "lucide-react";
import { contentQuery } from "@/lib/data";
import { useCachedData } from "@/lib/query";

export type HeroVariant = "about" | "contact" | "health" | "agro" | "partners" | "quality";

/* ---------- shared helpers ---------- */

function ParallaxImage({ image }: { image?: string }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el || !imgRef.current) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const p = Math.max(0, Math.min(1, -r.top / Math.max(r.height, 1)));
      imgRef.current.style.transform = `translateY(${(p * 60).toFixed(1)}px) scale(1.12)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!image) return null;
  return (
    <section ref={sectionRef} className="contents">
      <img
        ref={imgRef}
        src={image}
        alt=""
        className="page-hero-img"
        style={{ transform: "scale(1.12)" }}
      />
    </section>
  );
}

/** The old centered-eyebrow / rule / big-title stack — used by a few variants only. */
function CenteredCopy({
  eyebrow,
  title,
  children,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={`page-hero-copy ${align === "center" ? "page-hero-copy--center" : ""}`}>
      {eyebrow && <p className="lux-hero__eyebrow eyebrow">{eyebrow}</p>}
      <span className="lux-hero__rule" />
      <h1 className="lux-hero__title mt-6 max-w-3xl text-primary-foreground">
        <TickerWord text={title} />
      </h1>
      {children && <div className="lux-hero__copy mt-5 max-w-2xl">{children}</div>}
    </div>
  );
}

/* ---------- per-variant hero layouts ---------- */

/** ABOUT — two-column: copy left, a stacked "at a glance" panel right. */
function AboutHero({
  eyebrow,
  title,
  children,
  image,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  image?: string;
}) {
  return (
    <>
      <ParallaxImage image={image} />
      <div className="lux-hero__overlay absolute inset-0" />
      <div className="container-site relative grid gap-10 py-20 md:py-28 lg:grid-cols-[1.5fr_1fr] lg:items-center">
        <CenteredCopy eyebrow={eyebrow} title={title}>
          {children}
        </CenteredCopy>
        <div className="about-hero__panel" aria-hidden="true">
          <div className="about-hero__panel-row">
            <span className="about-hero__k">Founded</span>
            <span className="about-hero__v">Kigali, Rwanda</span>
          </div>
          <div className="about-hero__panel-row">
            <span className="about-hero__k">Divisions</span>
            <span className="about-hero__v">Human Health · Agrovet</span>
          </div>
          <div className="about-hero__panel-row">
            <span className="about-hero__k">Focus</span>
            <span className="about-hero__v">Import & distribution</span>
          </div>
          <span className="about-hero__panel-glow" />
        </div>
      </div>
    </>
  );
}

/** HUMAN HEALTH — tall left-aligned typographic hero with a heartbeat monitor strip. */
function HealthHero({
  eyebrow,
  title,
  children,
  image,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  image?: string;
}) {
  return (
    <>
      <ParallaxImage image={image} />
      <div className="lux-hero__overlay absolute inset-0" />
      <div className="health-hero__monitor" aria-hidden="true">
        <span className="health-hero__dot" />
        <svg className="health-hero__ecg" viewBox="0 0 400 60" preserveAspectRatio="none">
          <path d="M0,30 L120,30 L135,8 L152,52 L168,30 L260,30 L272,14 L286,44 L300,30 L400,30" />
        </svg>
      </div>
      <div className="container-site relative flex min-h-full flex-col justify-end py-24 md:py-32">
        <div className="health-hero__copy">
          {eyebrow && <p className="lux-hero__eyebrow eyebrow">{eyebrow}</p>}
          <h1 className="health-hero__title text-primary-foreground">
            <TickerWord text={title} />
          </h1>
          <span className="health-hero__underline" />
          {children && <p className="health-hero__lede">{children}</p>}
        </div>
      </div>
    </>
  );
}

/** AGROVET — full-bleed image with copy bottom-left over rolling hills and a sun. */
function AgroHero({
  eyebrow,
  title,
  children,
  image,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  image?: string;
}) {
  return (
    <>
      <ParallaxImage image={image} />
      <div className="lux-hero__overlay absolute inset-0" />
      <div className="agro-hero__scene" aria-hidden="true">
        <span className="agro-hero__sun" />
        <svg className="agro-hero__hills" viewBox="0 0 1440 200" preserveAspectRatio="none">
          <path d="M0,140 C260,60 520,180 760,120 C1000,60 1240,150 1440,90 L1440,200 L0,200 Z" />
        </svg>
        <svg
          className="agro-hero__hills agro-hero__hills--far"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
        >
          <path d="M0,110 C300,40 560,150 820,95 C1060,45 1240,130 1440,70 L1440,200 L0,200 Z" />
        </svg>
      </div>
      <div className="container-site relative flex min-h-full flex-col justify-end py-24 md:py-32">
        <div className="agro-hero__copy">
          {eyebrow && <p className="lux-hero__eyebrow eyebrow">{eyebrow}</p>}
          <h1 className="agro-hero__title text-primary-foreground">
            <TickerWord text={title} />
            <Sprout className="agro-hero__sprout" />
          </h1>
          <span className="agro-hero__rule" />
          {children && <p className="agro-hero__lede">{children}</p>}
        </div>
      </div>
    </>
  );
}

/** CONTACT — split: big contact block left, live info tiles right. */
function ContactHero({ title, children }: { title: string; children?: ReactNode }) {
  const { data: c = {} } = useCachedData(contentQuery);
  const tiles = [
    { icon: Mail, k: "Email", v: c.contact_email || "info@fsolutions.rw" },
    { icon: Phone, k: "Phone", v: c.contact_phone || "+250 727 553 317" },
    { icon: MapPin, k: "Visit", v: c.contact_location || "Kigali, Rwanda" },
  ];
  return (
    <>
      <div className="contact-hero__grid-bg" aria-hidden="true" />
      <div className="container-site relative grid gap-12 py-20 md:py-28 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <p className="contact-hero__stamp">Get in touch</p>
          <h1 className="contact-hero__title text-primary-foreground">
            <TickerWord text={title} />
          </h1>
          {children && <p className="contact-hero__lede">{children}</p>}
          <span className="contact-hero__stroke" />
        </div>
        <ul className="contact-hero__tiles">
          {tiles.map(({ icon: I, k, v }) => (
            <li key={k} className="contact-hero__tile">
              <span className="contact-hero__tile-icon">
                <I />
              </span>
              <span>
                <span className="contact-hero__tile-k">{k}</span>
                <span className="contact-hero__tile-v">{v}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/** PARTNERS — centered wordmark strip: names laid out like a logo carousel. */
function PartnersHero({ title, children }: { title: string; children?: ReactNode }) {
  const names = ["DKT International", "ACON Laboratories", "WAFI", "Rwanda Diabetic Association"];
  return (
    <>
      <div className="partners-hero__rings" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="container-site relative flex flex-col items-center py-20 text-center md:py-28">
        <p className="partners-hero__eyebrow">Partnerships</p>
        <h1 className="partners-hero__title text-primary-foreground">
          <TickerWord text={title} />
        </h1>
        {children && <p className="partners-hero__lede">{children}</p>}
        <div className="partners-hero__strip" aria-hidden="true">
          {names.map((n) => (
            <span key={n} className="partners-hero__name">
              {n}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

/** QUALITY — vertical certification rail on the left, copy center. */
function QualityHero({ title, children }: { title: string; children?: ReactNode }) {
  const stamps = ["FDA", "GDP", "GMP", "QA"];
  return (
    <>
      <div className="quality-hero__grid" aria-hidden="true" />
      <div className="quality-hero__rail" aria-hidden="true">
        {stamps.map((s) => (
          <span key={s} className="quality-hero__stamp">
            {s}
          </span>
        ))}
      </div>
      <div className="container-site relative flex flex-col items-start py-20 md:py-28 lg:pl-40">
        <p className="quality-hero__eyebrow">Our commitment</p>
        <h1 className="quality-hero__title text-primary-foreground">
          <TickerWord text={title} />
        </h1>
        {children && <p className="quality-hero__lede">{children}</p>}
      </div>
    </>
  );
}

/* ---------- dispatcher ---------- */

const LAYOUTS: Record<
  HeroVariant,
  (p: { eyebrow?: string; title: string; children?: ReactNode; image?: string }) => ReactNode
> = {
  about: AboutHero,
  health: HealthHero,
  agro: AgroHero,
  contact: ContactHero,
  partners: PartnersHero,
  quality: QualityHero,
};

export function PageHero({
  eyebrow,
  title,
  children,
  image,
  variant = "about",
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  image?: string;
  variant?: HeroVariant;
}) {
  const Layout = LAYOUTS[variant];
  return (
    <section
      className={`page-hero page-hero--${variant} relative flex items-center overflow-hidden`}
    >
      <Layout eyebrow={eyebrow} title={title} image={image}>
        {children}
      </Layout>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 text-2xl font-semibold text-primary-deep md:text-4xl">{title}</h2>
      {children && <p className="mt-3 text-muted-foreground">{children}</p>}
    </div>
  );
}
