import type { ReactNode } from "react";
import { hero, site } from "@/content";
import { CartMockup, EmailMockup } from "./Mockups";
import { Button, Container, SelectionHandles, selectionBlue } from "./ui";

/**
 * A headline line with any {word} drawn selected, as in a design tool. On load a cursor drags a
 * marquee across the word, then lets go and the selection box and handles appear (the .drag-*
 * animations in globals.css; with reduced motion, just the box).
 */
function selected(line: string) {
  const inset = "-inset-x-[0.14em] -top-[0.02em] -bottom-[0.1em]";
  return line.split(/(\{[^}]+\})/g).map((part, i) =>
    part.startsWith("{") ? (
      <span key={i} className="relative inline-block">
        {part.slice(1, -1)}
        <span aria-hidden className={`drag-marquee pointer-events-none absolute ${inset}`} style={{ border: `1px solid ${selectionBlue}`, background: `color-mix(in srgb, ${selectionBlue} 12%, transparent)` }} />
        <SelectionHandles className={`drag-box ${inset}`} handleClassName="drag-handle" />
        <svg aria-hidden viewBox="0 0 16 20" className="drag-cursor pointer-events-none absolute size-[22px]">
          <path d="M1 1v15.5l4.2-4.1 2.7 6.2 2.6-1.1-2.7-6.1H14z" fill="#1d1d1b" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      </span>
    ) : part,
  );
}

/** A six-armed asterisk, as on printed ephemera. Thick strokes by default, so it holds up small; `weight` thins them for bigger uses. */
export function Asterisk({ className = "", weight = 4 }: { className?: string; weight?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth={weight} strokeLinecap="round">
      <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />
    </svg>
  );
}

/**
 * The hero: the booking line, the headline, the intro, then a row of storefront screens.
 */
// The cart mockup's shape (width / height); it's drawn in HTML, so this is ours to pick.
const cartRatio = 0.875;
// The email mockup's shape, the same idea
const emailRatio = 0.78;

/** One storefront screen in its frame, with its label underneath after a small blue dot. */
function Shot({ ratio, label, children }: { ratio: number; label: string; children: ReactNode }) {
  return (
    <figure className="flex min-w-0 shrink-0 flex-col items-start gap-3 lg:w-full">
      <div className="shot group relative h-[220px] overflow-hidden rounded-screen border border-line lg:h-auto lg:w-full" style={{ aspectRatio: `${ratio}` }}>
        {children}
      </div>
      <figcaption className="small flex items-start gap-2 font-medium tracking-[-0.02em] text-balance">
        <i aria-hidden className="mt-[0.45em] size-2 shrink-0 rounded-full bg-accent" />
        {label}
      </figcaption>
    </figure>
  );
}

export function EditorialHero() {
  // The screens in order: the images, the cart, then any image marked `afterCart`
  // ("email" is drawn in code too, if it goes back in the row)
  const row: ((typeof hero.shots)[number] | "cart" | "email")[] = [...hero.shots.filter((x) => !x.afterCart), "cart", ...hero.shots.filter((x) => x.afterCart)];
  return (
    <section className="relative">
      <Container className="relative py-8 lg:py-14">
        {/* Booking line, above the headline */}
        <p className="mono mb-6 flex items-center gap-3">
          <Asterisk className="live-star size-4" />
          {site.availability}
        </p>
        {/* Desktop: sized to the content width (the window less the gutter, frame and padding,
            212px) so the longer line, about 12.5em, always fits on one line with room to spare;
            capped at 82px. */}
        <h1 className="relative z-1 serif text-[clamp(36px,6vw,72px)] leading-[1.02] tracking-[-0.04em] lg:text-[min(72px,calc((100vw-212px)/14.75))]">
          {hero.heading.map((l) => <span key={l} className="block">{selected(l)}</span>)}
        </h1>

        {/* Intro, in Manrope medium, 21px on desktop */}
        <p className="mt-6 max-w-[46rem] font-sans text-[18px] font-medium leading-[1.45] tracking-[-0.02em] text-balance lg:mt-8 lg:text-[21px]">{hero.lede}</p>
        {/* The main button, which opens the contact form, and a second one down to the projects */}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-8">
          <Button href={site.bookingUrl} accent>{hero.cta.label}</Button>
          {/* A text link in the buttons' mono caps */}
          <a href={hero.cta.link.href} className="link font-mono text-[12px] tracking-[0.06em] uppercase sm:text-[14px]">{hero.cta.link.label}</a>
        </div>

        {/* Storefront screens: a row of three, still. On desktop it's a grid whose columns are as wide
            as each screen's shape (width / height), so all three come out the same height and the row
            fills the content width exactly. Phones scroll it sideways. */}
        <div
          className="relative z-1 -mx-4 mt-10 flex gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 lg:mt-14 lg:grid lg:gap-4 lg:overflow-visible lg:pb-0"
          style={{ gridTemplateColumns: row.map((r) => `${(r === "cart" ? cartRatio : r === "email" ? emailRatio : r.width / r.height).toFixed(3)}fr`).join(" ") }}
        >
          {row.map((shot) =>
            shot === "cart" ? (
              // A screen drawn in HTML: a cart drawer
              <Shot key="cart" ratio={cartRatio} label={hero.cart.tag}>
                <CartMockup className="size-full" />
              </Shot>
            ) : shot === "email" ? (
              // A screen drawn in HTML: a launch email in an inbox
              <Shot key="email" ratio={emailRatio} label={hero.email.tag}>
                <EmailMockup className="size-full" {...hero.email} />
              </Shot>
            ) : (
              <Shot key={shot.src} ratio={shot.width / shot.height} label={shot.tag ?? shot.label}>
                <div className="relative size-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} decoding="async" className="size-full object-cover" />
                  {/* A second image that fades in on hover, as a product card swaps to a lifestyle shot */}
                  {shot.hover && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={shot.hover} alt="" width={shot.width} height={shot.height} decoding="async" loading="lazy" className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  )}
                </div>
              </Shot>
            ),
          )}
        </div>
      </Container>
    </section>
  );
}
