import { createFileRoute, Link } from "@tanstack/react-router";

import { RaizMark, Star } from "@/components/RaizMark";
import bodegaAsset from "@/assets/raiz-bodega.jpg.asset.json";
import heroAsset from "@/assets/raiz-hero.jpg.asset.json";
import tartarAsset from "@/assets/raiz-tartar.jpg.asset.json";
import { chefPick, drinkSections, foodSections, type MenuSection } from "@/lib/menu";

type Carta = "comida" | "bebidas";

const title = "Raíz · Carta de comida y bebidas";
const description =
  "Carta de Raíz, cocina de mercado en Rivas-Vaciamadrid: entrantes, arroces, pescados, carnes, postres y bodega.";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { carta?: Carta } =>
    search["carta"] === "bebidas" ? { carta: "bebidas" } : {},
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { carta } = Route.useSearch();
  const active: Carta = carta ?? "comida";
  const sections = active === "comida" ? foodSections : drinkSections;

  return (
    <div className="min-h-screen">
      <header className="relative isolate flex min-h-[34rem] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center sm:min-h-[42rem]">
        <img
          src={heroAsset.url}
          alt=""
          fetchPriority="high"
          width={1792}
          height={1008}
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-(image:--gradient-hero)" />
        <div className="pointer-events-none absolute inset-4 -z-10 border border-primary/25 sm:inset-6" />

        <div className="animate-in duration-1000 fade-in slide-in-from-bottom-4">
          <RaizMark className="mx-auto h-16 w-16 text-primary" />
          <h1 className="mt-7 pl-[0.22em] font-display text-7xl font-medium tracking-[0.22em] text-primary sm:text-8xl md:text-9xl">
            RAÍZ
          </h1>
          <p className="mt-5 text-[0.7rem] font-medium tracking-[0.42em] text-foreground/85 uppercase sm:text-xs">
            Cocina de mercado · Rivas-Vaciamadrid
          </p>
          <div className="mt-9 flex items-center justify-center gap-4 text-primary">
            <span className="h-px w-8 bg-primary/50 sm:w-14" />
            <Star className="h-2.5 w-2.5" />
            <p className="font-display text-3xl whitespace-nowrap italic">Felices Fiestas</p>
            <Star className="h-2.5 w-2.5" />
            <span className="h-px w-8 bg-primary/50 sm:w-14" />
          </div>
        </div>
      </header>

      <nav
        aria-label="Carta"
        className="sticky top-0 z-10 border-y border-border bg-background-deep/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl justify-center gap-12 px-6">
          <TabLink label="Comida" value="comida" active={active} />
          <TabLink label="Bebidas" value="bebidas" active={active} />
        </div>
        <div className="border-t border-border/60">
          <ul className="mx-auto flex max-w-6xl gap-7 overflow-x-auto px-6 py-3 md:justify-center">
            {sections.map((section) => (
              <li key={section.id} className="shrink-0">
                <a
                  href={`#${section.id}`}
                  className="text-[0.7rem] tracking-[0.2em] whitespace-nowrap text-foreground/65 uppercase transition-colors hover:text-primary"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 pt-14 pb-24 sm:px-6 sm:pt-20">
        {active === "comida" ? (
          <section
            aria-label="Recomendación del chef"
            className="mb-14 grid overflow-hidden rounded-md border border-primary/40 bg-card shadow-(--shadow-card) md:grid-cols-2"
          >
            <img
              src={tartarAsset.url}
              alt="Steak tartar con yema curada y tostas de masa madre"
              width={1472}
              height={1104}
              className="aspect-[4/3] size-full object-cover md:aspect-auto"
            />
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <p className="text-[0.7rem] font-medium tracking-[0.38em] text-primary uppercase">
                Recomendación del chef
              </p>
              <h2 className="mt-5 font-display text-4xl leading-tight font-medium sm:text-5xl">
                {chefPick.name}
              </h2>
              <p className="mt-4 text-lg font-light text-muted-foreground">
                {chefPick.description}
              </p>
              <div className="mt-8 flex items-center gap-5">
                <span className="h-px w-16 bg-primary/50" />
                <p className="font-display text-4xl font-semibold whitespace-nowrap text-primary lining-nums">
                  {chefPick.price}
                </p>
              </div>
            </div>
          </section>
        ) : (
          <section
            aria-label="Bodega"
            className="relative isolate mb-14 flex min-h-64 items-center overflow-hidden rounded-md border border-primary/40 shadow-(--shadow-card) sm:min-h-80"
          >
            <img
              src={bodegaAsset.url}
              alt=""
              width={1904}
              height={816}
              className="absolute inset-0 -z-20 size-full object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-(image:--gradient-banner)" />
            <div className="max-w-md p-8 sm:p-12">
              <p className="text-[0.7rem] font-medium tracking-[0.38em] text-primary uppercase">
                Nuestra bodega
              </p>
              <p className="mt-4 font-display text-3xl leading-snug italic sm:text-4xl">
                Pregunte por el vino recomendado para cada plato
              </p>
            </div>
          </section>
        )}

        <div className="rounded-md border border-border bg-card/70 p-2 shadow-(--shadow-card)">
          <div className="grid gap-x-20 gap-y-16 rounded-sm border border-border/70 px-6 py-12 sm:px-12 sm:py-16 md:grid-cols-2">
            {sections.map((section, index) => (
              <Section key={section.id} section={section} index={index + 1} />
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-border bg-background-deep/80 px-6 pt-16 pb-10">
        <div className="mx-auto grid max-w-6xl gap-12 text-center md:grid-cols-3 md:text-left">
          <div>
            <div className="flex items-center justify-center gap-4 md:justify-start">
              <RaizMark className="h-11 w-11 text-primary" />
              <p className="font-display text-4xl font-medium tracking-[0.2em] text-primary">RAÍZ</p>
            </div>
            <p className="mt-4 text-[0.7rem] tracking-[0.3em] text-foreground/75 uppercase">
              Cocina de mercado · Rivas-Vaciamadrid
            </p>
          </div>
          <div>
            <h2 className="text-[0.7rem] font-medium tracking-[0.38em] text-primary uppercase">
              Reservas
            </h2>
            <ul className="mt-4 space-y-2 font-display text-xl lining-nums">
              <li>
                <a className="transition-colors hover:text-primary" href="tel:+34910000000">
                  910 000 000
                </a>
              </li>
              <li>
                <a
                  className="transition-colors hover:text-primary"
                  href="mailto:reservas@raizcocina.es"
                >
                  reservas@raizcocina.es
                </a>
              </li>
              <li>www.raizcocina.es</li>
            </ul>
          </div>
          <div>
            <h2 className="text-[0.7rem] font-medium tracking-[0.38em] text-primary uppercase">
              Información
            </h2>
            <p className="mt-4 text-sm leading-relaxed font-light text-muted-foreground">
              {active === "comida"
                ? "Precios por ración en euros, IVA incluido. Consulte a nuestro personal sobre alérgenos e intolerancias."
                : "Precios en euros, IVA incluido. Prohibida la venta de alcohol a menores de 18 años."}
            </p>
          </div>
        </div>
        <p className="mx-auto mt-14 max-w-6xl border-t border-border/60 pt-6 text-center text-xs font-light text-muted-foreground/80">
          Restaurante ficticio creado para un ejercicio de FP de Cocina.
        </p>
      </footer>
    </div>
  );
}

function TabLink({ label, value, active }: { label: string; value: Carta; active: Carta }) {
  const isActive = active === value;
  return (
    <Link
      to="/"
      search={value === "bebidas" ? { carta: "bebidas" } : {}}
      resetScroll={false}
      aria-current={isActive ? "page" : undefined}
      className={`relative py-5 text-xs font-medium tracking-[0.35em] uppercase transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:bg-primary after:transition-transform sm:text-sm ${
        isActive
          ? "text-primary after:scale-x-100"
          : "text-foreground/70 after:scale-x-0 hover:text-foreground"
      }`}
    >
      {label}
    </Link>
  );
}

function Section({ section, index }: { section: MenuSection; index: number }) {
  return (
    <section aria-labelledby={section.id} className="scroll-mt-36">
      <p aria-hidden="true" className="font-display text-lg text-primary/60 italic lining-nums">
        {String(index).padStart(2, "0")}
      </p>
      <div className="mt-1 flex items-center gap-4">
        <h2
          id={section.id}
          className="font-display text-2xl font-medium tracking-[0.12em] text-primary uppercase sm:text-3xl"
        >
          {section.title}
        </h2>
        <span className="h-px flex-1 bg-border" />
      </div>
      {section.note ? (
        <p className="mt-2 text-sm font-light text-muted-foreground italic">{section.note}</p>
      ) : null}
      <ul className="mt-7 space-y-6">
        {section.items.map((item) => (
          <li key={item.name}>
            <div className="flex items-baseline gap-3">
              <h3 className="min-w-0 font-display text-[1.4rem] leading-snug font-semibold">{item.name}</h3>
              <span
                aria-hidden="true"
                className="min-w-6 flex-1 -translate-y-1 border-b border-dotted border-primary/35"
              />
              <span className="font-display text-xl font-semibold whitespace-nowrap text-primary lining-nums tabular-nums">
                {item.price}
              </span>
            </div>
            {item.description ? (
              <p className="mt-1 max-w-[38ch] text-sm leading-relaxed font-light text-muted-foreground">
                {item.description}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
