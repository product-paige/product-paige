import type { Metadata } from "next";
import { notFound, site } from "@/content";
import { PageRails, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { Button, Container, Eyebrow, section, sectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: `Page not found · ${site.logo}`,
  robots: { index: false },
};

/** A link that goes nowhere: the site's own header and footer, a short note and the ways back in. */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <div className="page-frame">
        <PageRails />
        <main>
          <section className={`${section} border-t-0`}>
            <Container className="py-10 lg:py-20">
              <Eyebrow>{notFound.label}</Eyebrow>
              <h1 className={`${sectionHeading} max-w-3xl`}>{notFound.heading}</h1>
              <p className="lede mt-6 max-w-xl">{notFound.body}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href="/" accent>{notFound.home}</Button>
                {notFound.links.map((l) => (
                  <a key={l.href} href={l.href} className="link font-mono text-[12px] tracking-[0.06em] uppercase sm:text-[14px]">{l.label}</a>
                ))}
              </div>
            </Container>
          </section>
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
