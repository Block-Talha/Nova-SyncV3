import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { costPerOutcome, exampleMediaSpend } from "@/lib/budget";
import { formatPrice, price } from "@/lib/estimate";
import { pageMetadata } from "@/lib/seo";
import { categories } from "@/lib/service-catalog";
import { catalogService, servicePages } from "@/lib/service-pages";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ServiceCalculator } from "@/components/ServiceCalculator";
import "./calculator.css";

export const metadata = pageMetadata(
  "/pricings",
  "Digital Marketing Cost Calculator",
  "Select services to compare setup fees and monthly management. See your first-month estimate, see which costs are separate and request an itemised quote.",
);

function FeeGuide() {
  const meta = catalogService("meta-ads");
  const mediaBudget = exampleMediaSpend;
  const heading = "font-headline text-xl font-bold text-on-surface sm:text-2xl";

  return (
    <section className="mt-14 space-y-8 border-t border-outline-variant/50 pt-10 leading-relaxed text-on-surface-variant">
      <div>
        <h2 className={heading}>How much does digital marketing cost?</h2>
        <p className="mt-3">
          Nova Sync charges {formatPrice(price(meta.fee))} per month for Meta Ads
          management and {formatPrice(price(catalogService("google-ads").fee))} per month for Google Ads.
          Compare all our fees by service below.
          {" "}<Link className="underline underline-offset-4 hover:text-primary-fixed" href="/faqs">Read our pricing and payment FAQs</Link>.
        </p>
      </div>
      <div className="divide-y divide-outline-variant/40 rounded-xl border border-outline-variant/40 bg-surface-container-low px-5 sm:px-8">
        {categories.map((category) => (
          <details key={category.id} className="py-5">
            <summary className="cursor-pointer font-bold text-primary-fixed">{category.title}</summary>
            <dl className="mt-3 divide-y divide-outline-variant/30">
              {category.services.map((service) => {
                const page = servicePages.find((entry) => entry.catalogId === service.id);
                return (
                  <div key={service.id} className="grid gap-1 py-3 sm:grid-cols-2 sm:gap-4">
                    <dt>
                      {page ? (
                        <Link href={`/services/${page.slug}`} className="underline underline-offset-4 hover:text-primary-fixed">
                          {service.name}
                        </Link>
                      ) : service.name}
                    </dt>
                    <dd className="sm:text-right">
                      <span className="font-bold text-on-surface">{formatPrice(price(service.fee))}</span>
                      <span className="block text-sm">{service.unit === "One-time" ? "One time" : service.unit}</span>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </details>
        ))}
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h2 className={heading}>What will I pay in month one?</h2>
          <p className="mt-3">
            Add your first monthly fees to any one time setup, project and individual item costs.
            Only monthly fees repeat automatically in the estimate. A plus sign means the cost
            can go higher. Add custom quotes separately.
          </p>
        </div>
        <div>
          <h2 className={heading}>Is ad spend included?</h2>
          <p className="mt-3">
            No. Budget for media spend separately from agency fees.
            {meta.fee.kind === "fixed" && (
              <>
                {" "}For example, {formatPrice(price(meta.fee))} for Meta Ads management
                {" "}+ PKR {mediaBudget.toLocaleString("en-US")} in hypothetical ad spend = PKR{" "}
                {(mediaBudget + meta.fee.amount).toLocaleString("en-US")} for one month
                before optional extras. The example assumes no minimum spend.
              </>
            )}
          </p>
        </div>
      </div>
      <section id="booking-cost" className="scroll-mt-28">
        <h2 className={heading}>How much does each confirmed booking cost?</h2>
        <p className="mt-3 max-w-3xl">
          Divide media spend by the number of confirmed bookings from the same campaign and period.
          In this fictional month, PKR {mediaBudget.toLocaleString("en-US")} in ads produced the following results.
          Count each qualified person once, even if they send several messages.
        </p>
        <table className="mt-5 w-full max-w-3xl text-left text-sm sm:text-base">
          <caption className="sr-only">Illustrative media costs before agency fees</caption>
          <thead className="text-on-surface">
            <tr><th scope="col">Outcome</th><th scope="col" className="p-2 text-right">Count</th><th scope="col" className="text-right">Media cost per outcome</th></tr>
          </thead>
          <tbody>
            {([["Messages", 100], ["Qualified enquiries", 25], ["Confirmed bookings", 5]] as const).map(([label, count]) => {
              const cost = costPerOutcome(mediaBudget, count);
              return (
                <tr key={label} className="border-t border-outline-variant/40">
                  <th scope="row" className="py-3 font-normal">{label}</th>
                  <td className="p-2 text-right">{count}</td>
                  <td className="text-right font-bold text-primary-fixed">
                    {cost === null ? "Unavailable" : "PKR " + cost.toLocaleString("en-US")}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-4 max-w-3xl">
          With zero bookings, a cost per booking cannot be calculated.
          {" "}<Link href="/services/google-ads" className="underline underline-offset-4 hover:text-primary-fixed">Compare search campaigns</Link>
          {" "}using the same definition of a booking.
        </p>
      </section>
    </section>
  );
}

export default function CalculatorPage() {
  return (
    <div className="pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Nav />
      <main className="calc relative mx-auto max-w-[1280px] px-4 pb-24 pt-[102px] lg:px-8 lg:pt-[115px]">
        <Breadcrumbs name="Pricing" path="/pricings" />
        <div className="mb-6 lg:mb-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-outline-variant/30 bg-surface-container-low px-3 py-1.5 font-headline text-label-xs uppercase lg:px-4 lg:py-2">
            <span className="h-2 w-2 rounded-full bg-primary-fixed motion-safe:animate-pulse" />
            <span className="lg:hidden">Service Calculator</span>
            <span className="hidden lg:inline">Transparent Agency Pricing</span>
          </p>
          <h1 className="mt-4 font-headline text-[32px] font-extrabold leading-9 tracking-[-0.03em] lg:mt-6 lg:text-headline-lg">
            Estimate your <span className="text-primary-fixed">digital marketing costs</span>
          </h1>
          <p className="mt-2 max-w-[300px] text-body-sm text-on-surface-variant lg:mt-4 lg:max-w-none lg:text-body-lg">
            Select services to compare setup and monthly fees in PKR. Plan ad spend separately in your estimate.
          </p>
        </div>
        <ServiceCalculator services={servicePages.map(({ slug, catalogId }) => ({ slug, catalogId }))} />
        <FeeGuide />
      </main>
      <Footer />
    </div>
  );
}
