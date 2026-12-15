import { createFileRoute, Link } from "@tanstack/react-router";

import { RaizMark, Star } from "@/components/RaizMark";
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
      <header className="px-6 pt-14 pb-10 text-center sm:pt-20">
        <RaizMark className="mx-auto h-14 w-14 text-primary" />
        <h1 className="mt-6 font-display text-6xl font-medium tracking-[0.18em] text-primary sm:text-7xl">
          RAÍZ
        </h1>
        <p className="mt-4 text-[0.7rem] font-medium tracking-[0.42em] text-foreground/80 uppercase">
          Cocina de mercado · Rivas-Vaciamadrid
        </p>
        <div className="mt-7 flex items-center justify-center gap-4 text-primary">
          <span className="h-px w-12 bg-primary/40" />
          <Star className="h-2.5 w-2.5" />
          <p className="font-display text-2xl italic">Felices Fiestas</p>
          <Star className="h-2.5 w-2.5" />
          <span className="h-px w-12 bg-primary/40" />
        </div>
      </header>

      <nav
        aria-label="Carta"
        className="sticky top-0 z-10 border-y border-border bg-background-deep/85 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-5xl justify-center gap-10 px-6">
          <TabLink label="Comida" value="comida" active={active} />
          <TabLink label="Bebidas" value="bebidas" active={active} />
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 pt-12 pb-20 sm:pt-16">
        {active === "comida" ? (
          <section
            aria-label="Recomendación del chef"
            className="mb-16 grid gap-6 rounded-md border border-primary/40 bg-card p-7 shadow-(--shadow-card) sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-10 sm:p-9"
          >
            <div className="sm:border-r sm:border-border sm:pr-10">
              <p className="text-[0.65rem] font-medium tracking-[0.35em] text-primary uppercase">
                Recomendación
              </p>
              <p className="mt-1 font-display text-3xl italic">del chef</p>
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-2xl font-semibold">{chefPick.name}</h2>
              <p className="mt-1 font-light text-muted-foreground">{chefPick.description}</p>
            </div>
            <p className="font-display text-3xl font-semibold whitespace-nowrap text-primary lining-nums">
              {chefPick.price}
            </p>
          </section>
        ) : (
          <p className="mb-14 text-center font-display text-2xl text-primary italic">
            Pregunte por el vino recomendado para cada plato
          </p>
        )}

        <div className="grid gap-x-16 gap-y-16 md:grid-cols-2">
          {sections.map((section) => (
            <Section key={section.id} section={section} />
          ))}
        </div>
      </main>

      <footer className="border-t border-border bg-background-deep/70 px-6 py-12 text-center">
        <Star className="mx-auto h-3 w-3 text-primary" />
        <p className="mt-5 text-sm font-light text-muted-foreground">
          {active === "comida"
            ? "Precios por ración en euros, IVA incluido. Consulte a nuestro personal sobre alérgenos e intolerancias."
            : "Precios en euros, IVA incluido. Prohibida la venta de alcohol a menores de 18 años."}
        </p>
        <p className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium tracking-[0.22em] uppercase">
          <span>www.raizcocina.es</span>
          <a className="transition-colors hover:text-primary" href="mailto:reservas@raizcocina.es">
            reservas@raizcocina.es
          </a>
          <a className="transition-colors hover:text-primary" href="tel:+34910000000">
            910 000 000
          </a>
        </p>
        <p className="mt-6 text-xs font-light text-muted-foreground/80">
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
      className={`relative py-5 text-xs font-medium tracking-[0.35em] uppercase transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:bg-primary after:transition-transform ${
        isActive
          ? "text-primary after:scale-x-100"
          : "text-foreground/70 after:scale-x-0 hover:text-foreground"
      }`}
    >
      {label}
    </Link>
  );
}

function Section({ section }: { section: MenuSection }) {
  return (
    <section aria-labelledby={section.id}>
      <div className="flex items-center gap-4">
        <h2
          id={section.id}
          className="font-display text-2xl font-semibold tracking-[0.14em] text-primary uppercase"
        >
          {section.title}
        </h2>
        <span className="h-px flex-1 bg-border" />
      </div>
      {section.note ? (
        <p className="mt-2 text-sm font-light text-muted-foreground italic">{section.note}</p>
      ) : null}
      <ul className="mt-6 space-y-5">
        {section.items.map((item) => (
          <li key={item.name}>
            <div className="flex items-baseline gap-3">
              <h3 className="min-w-0 text-[1.05rem] font-medium">{item.name}</h3>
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
