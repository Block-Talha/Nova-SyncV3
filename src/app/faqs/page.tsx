import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { exampleMediaSpend } from "@/lib/budget";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { formatPrice, price } from "@/lib/estimate";
import { pageMetadata } from "@/lib/seo";
import { catalogService } from "@/lib/service-pages";

export const metadata = pageMetadata(
  "/faqs",
  "Digital Marketing FAQs",
  "Understand ad budgets, agency fees, project approvals, account ownership and what to send when requesting a digital marketing quote.",
);

function fee(id: string) {
  return formatPrice(price(catalogService(id).fee));
}

function Question({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="py-5">
      <summary className="cursor-pointer font-bold leading-relaxed text-on-surface hover:text-primary-fixed">{title}</summary>
      <p className="mt-3 max-w-3xl leading-relaxed">{children}</p>
    </details>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-5 font-headline text-2xl font-bold text-on-surface sm:text-3xl">{title}</h2>
      <div className="divide-y divide-outline-variant/40 rounded-xl border border-outline-variant/40 bg-surface-container-low px-5 sm:px-8">
        {children}
      </div>
    </section>
  );
}

export default function FAQs() {
  const meta = catalogService("meta-ads").fee;
  const media = exampleMediaSpend;

  return (
    <>
      <Nav />
      <main className="content-shell relative z-10 pb-20 pt-28 text-on-surface-variant lg:pt-36">
        <Breadcrumbs name="FAQs" path="/faqs" />
        <div className="max-w-4xl [&_a]:text-primary-fixed [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-white">
          <h1 className="font-headline text-4xl font-extrabold leading-tight tracking-tight text-on-surface sm:text-5xl lg:text-6xl">
            Digital marketing <span className="text-primary-fixed">FAQs</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed">
            Plan your marketing budget, choose a channel and see how our projects work.
            These answers summarise our standard terms. Your signed agreement and project scope set the details.
          </p>

          <Group title="Pricing and budgets">
            <Question title="How much does digital marketing cost?">
              Monthly management starts at {fee("meta-ads")} for Meta Ads, {fee("google-ads")} for Google Ads
              and {fee("seo-on-page-local")} for on page and local SEO. Choose services separately in
              the <Link href="/pricings">pricing calculator</Link>. Your written quote sets the final scope and price.
            </Question>
            <Question title="Does the management fee include ad spend?">
              No. The management fee pays for our work. You usually pay the platform directly to show your ads.
              {meta.kind === "fixed" && (
                <> For example, PKR {media.toLocaleString("en-US")} in ad spend plus {formatPrice(price(meta))} for
                  Meta Ads management comes to PKR {(media + meta.amount).toLocaleString("en-US")} for one month before extras.</>
              )}
            </Question>
            <Question title="How much should I spend on Facebook and Instagram ads?">
              Work backwards from a profitable sale. If you can spend PKR 2,000 on ads for each new customer
              and one in ten qualified enquiries becomes a sale, aim for PKR 200 per qualified enquiry.
              This is a planning example. Check the actual cost against closed sales before increasing spend.{" "}
              <Link href="/pricings#booking-cost">See how to calculate cost per booking</Link>.
            </Question>
            <Question title="What is the difference between a website and a landing page quote?">
              A single campaign page or microsite typically costs {fee("landing-page-microsite")}.
              Our <Link href="/services/web-design">website design and development</Link> range is {fee("website-design-development")}.
              Pages, integrations and booking features affect the quote. Domain, hosting and maintenance
              are separate unless included in writing.
            </Question>
            <Question title="How much does WhatsApp automation cost?">
              WhatsApp Business setup starts at {fee("whatsapp-business-setup")}. A{" "}
              <Link href="/services/whatsapp-automation">WhatsApp chatbot and automation</Link> project
              typically costs {fee("whatsapp-automation-chatbot")} once. CRM integration, maintenance and
              platform messaging fees are separate unless included in the quote.
            </Question>
            <Question title="When do I need to pay?">
              Our standard terms call for a 50% advance on project work and advance payment for recurring
              monthly services. Work begins after we receive the agreed advance. Your payment schedule
              lists instalments, due dates and any extras.
            </Question>
          </Group>

          <Group title="Choosing a service">
            <Question title="Should I start with Google Ads or Meta Ads?">
              Choose <Link href="/services/google-ads">Google Ads</Link> when buyers search for a specific
              service, such as a wedding venue in their city. Try <Link href="/services/meta-ads">Meta Ads</Link>{" "}
              on Facebook and Instagram when photos or short videos can introduce your offer. Compare the
              cost of qualified enquiries and confirmed bookings across channels.
            </Question>
            <Question title="Can I get leads without building a full website?">
              Yes. A business that takes orders in chat can start with ads that open a WhatsApp conversation.
              Prepare a short list of qualifying questions, decide who replies and record which enquiries
              turn into orders. A landing page helps when buyers need more detail before reaching out.
            </Question>
            <Question title="Is Google Business Profile setup included in monthly local SEO?">
              We charge {fee("google-business-profile")} once for profile setup.
              Monthly <Link href="/services/local-seo">local SEO</Link> starts at {fee("seo-on-page-local")}.
              Ask for both in the proposal if you need both.
            </Question>
            <Question title="Can we work together remotely?">
              Yes. Tell us your target market, time zone and preferred contact method so we can agree
              on a review schedule, reporting and who approves each campaign. Our published fees are in PKR.
            </Question>
            <Question title="How soon will I see results?">
              Ads can generate enquiries after approval and launch. For SEO, track relevant searches,
              clicks and enquiries over time. We agree on milestones and reporting in the project scope.
              We cannot guarantee a ranking, number of leads or return on ad spend.
            </Question>
            <Question title="What should I send for a quote?">
              Share your business type, target location, product or service, preferred outcome, budget range
              and any public website or social links. A short example of a good enquiry helps us plan the
              campaign. Leave out customer records, passwords and payment details.
            </Question>
          </Group>

          <Group title="Working with Nova Sync">
            <Question title="How do you set project timelines and approvals?">
              Your statement of work lists milestones, deliverables and deadlines. We ask for approval
              before publishing campaigns and creative work. Delays in content, access or feedback can
              move delivery dates. After five working days without a requested approval, we may pause the item.
            </Question>
            <Question title="How many design revisions are included?">
              Our standard scope includes two rounds per creative unless your statement of work says
              otherwise. Send one combined list of changes per round. We price extra rounds and additions
              to the scope separately.
            </Question>
            <Question title="Who owns my advertising accounts and website?">
              You retain ownership of your domain, hosting, ad accounts, social profiles and business
              listings. We use authorised access to deliver the work. Check the handover list together
              and remove access that is no longer needed.
            </Question>
            <Question title="Will I receive editable files and source code?">
              Approved custom deliverables transfer after full payment. List any editable artwork or source
              files you need in the statement of work. Our existing tools and reusable code remain ours.
              Third party assets keep their own licence terms.
            </Question>
            <Question title="Can I cancel monthly services or get a refund?">
              Our standard terms allow either party to end monthly services with 30 days’ written notice.
              Recurring terms renew unless notice is given 30 days before renewal. Work performed and
              expenses incurred remain payable. Under these terms we do not refund advances for work
              already started. Check your signed agreement and applicable rights.
            </Question>
            <Question title="What happens to my information when I request a quote?">
              The calculator prepares your estimate in your browser and leaves any optional media budget out of the draft. Opening WhatsApp passes the draft
              to WhatsApp. Our team receives the message when you send it. You can use the calculator
              with optional analytics off. Read our <Link href="/privacy-policy">privacy policy</Link>.
            </Question>
          </Group>
        </div>
      </main>
      <Footer />
    </>
  );
}
