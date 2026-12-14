import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { ServiceQuote } from "@/components/ServiceQuote";
import { formatPrice, price } from "@/lib/estimate";
import { organizationId, pageMetadata, siteUrl } from "@/lib/seo";
import { billingLabel } from "@/lib/service-catalog";
import { catalogService, servicePages } from "@/lib/service-pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getServicePage(params: Props["params"]) {
  const { slug } = await params;
  const page = servicePages.find((entry) => entry.slug === slug);
  if (!page) notFound();
  return page;
}

export async function generateMetadata({ params }: Props) {
  const page = await getServicePage(params);
  return pageMetadata(`/services/${page.slug}`, page.title, page.description);
}

export default async function ServicePage({ params }: Props) {
  const page = await getServicePage(params);
  const service = catalogService(page.catalogId);
  const path = `/services/${page.slug}`;
  const heading = "font-headline text-xl font-bold leading-snug text-on-surface sm:text-2xl";
  const link = "text-primary-fixed underline underline-offset-4 hover:text-white";

  return (
    <>
      <Nav />
      <main className="content-shell relative z-10 pb-20 pt-28 text-on-surface-variant lg:pt-36">
        <JsonLd data={{
          "@type": "Service",
          "@id": siteUrl + path + "#service",
          url: siteUrl + path,
          name: service.name,
          serviceType: page.name,
          description: page.introduction,
          provider: { "@id": organizationId },
        }} />
        <Breadcrumbs name={page.name} path={path} />
        <div className="grid items-start gap-10 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-3">
            <h1 className="font-headline text-4xl font-extrabold leading-tight tracking-tight text-on-surface sm:text-5xl lg:text-6xl">
              {page.heading}
            </h1>
            <p className="mt-6 text-lg leading-relaxed">{page.introduction}</p>
            <section className="mt-10 border-l-4 border-primary-fixed pl-5">
              <p className="mb-2 text-sm font-bold text-primary-fixed">Hypothetical example</p>
              <h2 className={heading}>{page.exampleTitle}</h2>
              <p className="mt-3 leading-relaxed">{page.example}</p>
              <Link href={page.nextStep.href} className={`mt-3 inline-block ${link}`}>{page.nextStep.label}</Link>
            </section>
          </div>
          <section className="rounded-xl border border-primary-fixed/40 bg-surface-container-low p-6 sm:p-8 lg:col-span-2">
            <h2 className={heading}>{page.feeQuestion}</h2>
            <p className="my-4 font-headline text-2xl font-bold text-primary-fixed">
              {formatPrice(price(service.fee))}{" "}
              <span className="text-base">{billingLabel(service.unit)}</span>
            </p>
            <p className="leading-relaxed">{page.scope}</p>
            <ServiceQuote name={page.name} />
            <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-3">
              <Link href={`/pricings#service=${page.slug}`} className={link}>Estimate this service</Link>
              <Link href="/pricings" className={link}>Compare all fees</Link>
            </div>
          </section>
        </div>
        {page.comparison && (
          <dl className="mt-12 grid gap-6 rounded-xl border border-outline-variant/40 bg-surface-container-low p-6 md:grid-cols-2 md:gap-12 sm:p-8">
            {page.comparison.map(([label, detail]) => (
              <div key={label}>
                <dt className={heading}>{label}</dt>
                <dd className="mt-3 leading-relaxed">{detail}</dd>
              </div>
            ))}
          </dl>
        )}
        <section className="mt-12">
          <h2 className={heading}>What should I prepare for a quote?</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed marker:text-primary-fixed">
            {page.checklist.map(item => <li key={item}>{item}</li>)}
          </ul>
        </section>
        <div className="mt-14 grid gap-8 border-t border-outline-variant/50 pt-10 md:grid-cols-2 lg:gap-16">
          {page.questions.map(({ question, answer, source }) => (
            <section key={question}>
              <h2 className={heading}>{question}</h2>
              <p className="mt-3 leading-relaxed">{answer}</p>
              {source && <a href={source.url} className={`mt-3 inline-block ${link}`}>{source.label}</a>}
            </section>
          ))}
        </div>
        <nav aria-label="Related services" className="mt-12 flex flex-wrap items-baseline gap-5">
          <h2 className={heading}>Related services</h2>
          {servicePages.filter(({ slug }) => page.related.includes(slug)).map(({ slug, name }) => (
            <Link key={slug} href={`/services/${slug}`} className={link}>{name}</Link>
          ))}
          <Link href="/faqs" className={link}>Pricing and project FAQs</Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
