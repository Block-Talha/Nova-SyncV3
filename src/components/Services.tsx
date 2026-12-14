import Link from "next/link";
import { categories, type Category, type Service } from "@/lib/service-catalog";
import { servicePages } from "@/lib/service-pages";
import { MaterialIcon } from "./MaterialIcon";

const [advertising, website, whatsapp, creative, operations] = categories;

function CheckItem({ item }: { item: Service }) {
  const page = servicePages.find((page) => page.catalogId === item.id);
  return (
    <li className="flex items-start gap-2">
      <span className="material-symbols-outlined mt-1 text-sm text-primary-container">
        check
      </span>
      {page ? (
        <Link href={`/services/${page.slug}`} className="underline decoration-primary-fixed/60 underline-offset-4 hover:text-primary-fixed">
          {item.name}
        </Link>
      ) : item.name}
    </li>
  );
}

function StandardServiceCard({ service, number, icon }: { service: Category; number: string; icon: string }) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container-low p-6 transition-all duration-300 hover:border-primary-fixed/30 hover:shadow-[0_0_20px_rgba(195,244,0,0.05)] sm:p-8">
      <div className="absolute left-0 top-0 h-full w-1 bg-outline-variant/20 transition-colors duration-300 group-hover:bg-primary-fixed" />
      <div className="mb-6 flex items-center justify-between">
        <span
          className="material-symbols-outlined text-4xl text-on-surface transition-colors group-hover:text-primary-container"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          {icon}
        </span>
        <span className="font-label-xs text-outline-variant group-hover:text-primary-container/50">
          {number}
        </span>
      </div>
      <h3 className="mb-4 font-title-md text-on-surface">{service.title}</h3>
      <ul className="space-y-3 font-body-sm text-on-surface-variant">
        {service.services.map((item) => (
          <CheckItem key={item.id} item={item} />
        ))}
      </ul>
    </div>
  );
}

export function Services() {
  return (
      <section
        id="pricing"
        className="relative scroll-mt-20 mx-auto max-w-container-max border-t border-outline-variant/10 px-4 py-16 sm:px-6 sm:py-20 lg:px-gutter lg:py-section-padding"
      >
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-primary-fixed/5 to-transparent" />

        <div className="relative z-10 mb-stack-lg text-center">
          <span className="mb-4 block font-label-xs uppercase tracking-[0.3em] text-primary-container">
            Service options
          </span>
          <h2 className="font-headline-lg text-on-surface">
            Digital Marketing Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body-lg text-on-surface-variant">
            Explore our services, then open the calculator to see prices and build your estimate.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          <StandardServiceCard service={advertising} number="01" icon="campaign" />
          <StandardServiceCard service={website} number="02" icon="language" />

          <div className="group relative overflow-hidden rounded-xl border-2 border-primary-fixed bg-surface-container-low p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(195,244,0,0.1)] sm:p-8 md:-translate-y-4">
            <div className="absolute right-0 top-0 rounded-bl-lg bg-primary-container px-3 py-1 font-label-xs font-bold text-on-primary-container">
              AUTOMATION
            </div>
            <div className="absolute left-0 top-0 h-full w-1 bg-primary-fixed" />
            <div className="mb-6 mt-2 flex items-center justify-between">
              <span
                className="material-symbols-outlined text-4xl text-primary-container"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                forum
              </span>
              <span className="font-label-xs text-primary-container/50">
                03
              </span>
            </div>
            <h3 className="mb-4 font-title-md text-on-surface">
              {whatsapp.title}
            </h3>
            <ul className="space-y-3 font-body-sm text-on-surface-variant">
              {whatsapp.services.map((item) => (
                <CheckItem key={item.id} item={item} />
              ))}
            </ul>
          </div>

          <StandardServiceCard service={creative} number="04" icon="branding_watermark" />

          <div className="group relative overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container-low p-6 transition-all duration-300 hover:border-primary-fixed/30 hover:shadow-[0_0_20px_rgba(195,244,0,0.05)] sm:p-8 md:col-span-2">
            <div className="absolute left-0 top-0 h-full w-1 bg-outline-variant/20 transition-colors duration-300 group-hover:bg-primary-fixed" />
            <div className="flex flex-col items-start gap-8 md:flex-row">
              <div className="flex-1">
                <div className="mb-6 flex items-center justify-between">
                  <span
                    className="material-symbols-outlined text-4xl text-on-surface transition-colors group-hover:text-primary-container"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    precision_manufacturing
                  </span>
                  <span className="font-label-xs text-outline-variant group-hover:text-primary-container/50">
                    05
                  </span>
                </div>
                <h3 className="mb-4 font-title-md text-on-surface">
                  {operations.title}
                </h3>
                <p className="mb-6 font-body-sm text-on-surface-variant">
                  Booking systems, loyalty programs, payment integrations, and performance reporting.
                </p>
              </div>
              <div className="w-full flex-1 rounded-lg border border-outline-variant/10 bg-surface-dim p-5 sm:p-6 md:min-w-80">
                <ul className="grid grid-cols-1 gap-x-4 gap-y-3 font-body-sm text-on-surface-variant sm:grid-cols-2">
                  {operations.services.map((item) => (
                    <CheckItem key={item.id} item={item} />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="relative mt-5 flex items-center sm:mt-6 sm:gap-5 sm:before:h-px sm:before:flex-1 sm:before:bg-outline-variant/50 lg:mt-8">
          <Link
            id="service-pricings"
            href="/pricings"
            className="group inline-flex min-h-12 w-full scroll-mt-28 items-center justify-between gap-6 rounded-lg border border-primary-fixed/45 bg-surface-container px-5 py-3 font-headline text-sm font-bold text-primary-fixed shadow-[0_0_14px_rgba(195,244,0,0.10)] hover:border-primary-fixed hover:bg-primary-fixed hover:text-on-primary-fixed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-fixed motion-safe:transition-colors sm:w-64 lg:w-[calc((100%-4rem)/3)]"
          >
            Pricing
            <MaterialIcon name="arrow_forward" className="text-lg motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
  );
}
