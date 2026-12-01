import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { liveProjects, offers, projects, site, type Project } from "@/content";
import { Faq } from "@/components/Faq";
import { Hotspot } from "@/components/Hotspot";
import { JsonLd } from "@/components/JsonLd";
import { PageRails, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { Button, Chip, Container, Eyebrow, Reveal, sectionHeading } from "@/components/ui";

type Params = { slug: string };

// Panels shown until a project has its own screenshots.
const placeholderGallery: NonNullable<Project["gallery"]> = [{ caption: "Homepage" }, { caption: "Product page" }, { caption: "Mobile" }];

// Only the projects listed above have pages; any other slug (a coming-soon project) is a 404
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return liveProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = liveProjects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.client} · ${site.logo}`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: p.client, description: p.summary, ...(p.image && { images: [p.image] }) },
  };
}

/**
 * A case study laid out like a studio project page: on desktop a narrow column on the left stays
 * pinned (the name and description, then the problem, approach, outcome and scope as an accordion) while large image panels
 * scroll past on the right. Then a full-width link to the next project.
 */
export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = liveProjects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = liveProjects[index];
  const nextIndex = (index + 1) % liveProjects.length;
  const next = liveProjects[nextIndex];
  // The key numbers sit in view under the description; the rest of the facts go in Scope.
  const stats = [...p.highlights.slice(0, 2), ...p.specs];
  const facts = p.highlights.slice(2);
  // Problem, approach and outcome are short, so they show in full; only Scope is a dropdown
  const story = [
    { label: "Problem", text: p.problem },
    { label: "Approach", text: p.approach },
    { label: "Outcome", text: p.outcome },
  ];
  const scope = [
    {
      q: "Scope",
      a: (
        <>
          {facts.length > 0 && (
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="small text-muted">{f.label}</dt>
                  <dd className="copy mt-0.5 leading-snug">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <ul className={`${facts.length ? "mt-5 " : ""}flex flex-wrap gap-2`}>
            {p.capabilities.map((c) => <li key={c}><Chip>{c}</Chip></li>)}
          </ul>
        </>
      ),
    },
  ];
  // The offer this project shows (Refresh, Project), so the buttons open the form with it picked
  const offer = offers.items.find((o) => p.shows && o.name.toLowerCase().includes(p.shows.toLowerCase()));
  const gallery = p.gallery ?? placeholderGallery;

  return (
    <>
      <JsonLd data={{ "@type": "CreativeWork", name: p.client, description: p.summary, genre: p.role, creator: { "@type": "Person", name: site.name, url: site.url }, url: `${site.url}/projects/${p.slug}`, keywords: p.capabilities.join(", "), ...(p.image && { image: `${site.url}${p.image}` }) }} />
      <SiteHeader />
      <div className="page-frame">
      <PageRails />
      <main>
        {/* No top rule: the sticky header above already draws one */}
        <section className="py-8 lg:py-12">
          <Container className="grid gap-10 lg:grid-cols-[minmax(0,440px)_1fr] lg:gap-12">
            {/* Pinned column */}
            <Reveal className="lg:self-start">
              {/* On phones, the first picture comes before the words */}
              {gallery[0]?.src && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={gallery[0].src} alt={`${p.client}: ${gallery[0].caption}`} decoding="async" className="mb-8 block h-auto w-full rounded-ui lg:hidden" />
              )}
              {/* The role as a grey pill, the name, the one-line angle, then the longer description */}
              <Chip>{p.role}</Chip>
              <h1 className={`${sectionHeading} mt-4`}>{p.client}</h1>
              <p className="lede mt-4 text-balance">{p.tagline}</p>
              <p className="copy mt-3 text-muted">{p.summary}</p>

              {/* The key numbers, always in view */}
              <dl className="mt-6 grid grid-cols-2 border-t border-l border-line">
                {stats.map((f) => (
                  <div key={f.label} className="border-r border-b border-line p-3">
                    <dt className="small text-muted">{f.label}</dt>
                    <dd className="copy mt-1 leading-snug font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>

              {/* Problem, approach and outcome in full */}
              <div className="mt-8 space-y-5">
                {story.map((s) => (
                  <div key={s.label}>
                    <Eyebrow as="h2">{s.label}</Eyebrow>
                    <p className="copy mt-2">{s.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Faq items={scope} startOpen={null} />
              </div>

              {/* Start a project (opens the contact drawer with this project's offer picked) and the live site */}
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={site.bookingUrl} interest={offer?.interest} accent>{projects.cta.label}</Button>
                {p.liveUrl && <Button href={p.liveUrl}>View the live site</Button>}
              </div>
            </Reveal>

            {/* Large panels */}
            <div className="grid gap-4 lg:gap-6">
              {gallery.map((g, i) => (
                <Reveal key={g.caption} delay={i === 0 ? 120 : 0} className={i === 0 && g.src ? "hidden lg:block" : ""}>
                  {/* A photo shows at its own shape, uncropped; an empty panel keeps the wide placeholder shape */}
                  <figure className={`@container relative overflow-hidden rounded-ui bg-scrap ${g.src ? "" : "aspect-[4/3] lg:aspect-[16/11]"}`}>
                    {g.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={g.src} alt={`${p.client}: ${g.caption}`} loading={i === 0 ? "eager" : "lazy"} decoding="async" className="block h-auto w-full" />
                    ) : (
                      <span className="grid size-full place-items-center serif text-[28px] text-muted">{g.caption}</span>
                    )}
                    {/* Blue dots with a note on why each part was designed that way */}
                    {g.src && g.hotspots?.map((h) => <Hotspot key={h.text} {...h} />)}
                    {g.src && (
                      <figcaption className="absolute bottom-3 left-3">
                        <Chip className="bg-paper">{g.caption}</Chip>
                      </figcaption>
                    )}
                  </figure>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* A blue card to start one like it */}
        <section className="pb-10 lg:pb-16">
          <Container>
            <Reveal>
              <aside className="folded on-dark paper flex flex-wrap items-end justify-between gap-6 bg-accent p-6 text-white sm:p-8 lg:p-12">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.12em] text-white/70 uppercase">{projects.closing.label}</p>
                  <p className={`${sectionHeading} mt-4`}>{projects.closing.line}</p>
                  {offer && <p className="lede mt-3 text-white/80">{projects.closing.offer(offer.name, offer.price)}</p>}
                </div>
                <Button href={site.bookingUrl} interest={offer?.interest} light>{projects.cta.label}</Button>
              </aside>
            </Reveal>
          </Container>
        </section>

        {/* Somewhere to go next: the next project, or the scrapbook while this is the only one */}
        {(() => {
          const link = next.slug !== p.slug ? { label: projects.nextLabel, title: next.client, href: `/projects/${next.slug}` } : projects.moreLink;
          return (
            <section className="border-t border-grid">
              <a href={link.href} className="group block transition-colors hover:bg-sheet">
                <Container className="flex items-center justify-between gap-8 py-10 lg:py-14">
                  <div>
                    <p className="mono flex items-center gap-3"><i aria-hidden className="size-3 rounded-full bg-accent" />{link.label}</p>
                    <p className={`${sectionHeading} mt-6 transition-colors group-hover:text-accent`}>{link.title}</p>
                  </div>
                  <svg aria-hidden viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round" className="size-10 shrink-0 text-muted transition duration-300 group-hover:translate-x-1 group-hover:text-accent lg:size-12">
                    <path d="M4 10h12M11 5l5 5-5 5" />
                  </svg>
                </Container>
              </a>
            </section>
          );
        })()}
      </main>
      </div>
      <SiteFooter />
    </>
  );
}
