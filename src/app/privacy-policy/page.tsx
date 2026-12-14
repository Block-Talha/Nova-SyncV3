import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CookieSettingsButton } from "@/components/CookieNotice";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { pageMetadata } from "@/lib/seo";
import { businessEmail } from "@/lib/site-content";

export const metadata = pageMetadata(
  "/privacy-policy",
  "Privacy Policy and Cookie Choices",
  "Learn how Nova Sync handles enquiries, job applications, online measurement and privacy requests.",
);

export default function PrivacyPolicy() {
  const settingsLink = "text-primary-fixed underline underline-offset-4 hover:text-white";
  return (
    <>
      <Nav />
      <main className="content-shell relative z-10 pb-20 pt-28 text-on-surface-variant lg:pt-36">
        <Breadcrumbs name="Privacy policy" path="/privacy-policy" />
        <article className="max-w-3xl space-y-10 leading-relaxed [&_a]:text-primary-fixed [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-white [&_h2]:font-headline [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-on-surface [&_p]:mt-4">
          <header>
            <h1 className="font-headline text-4xl font-extrabold tracking-tight text-on-surface sm:text-5xl lg:text-6xl">
              Privacy <span className="text-primary-fixed">policy</span>
            </h1>
            <p className="text-sm">Last updated <time dateTime="2026-12-14">14 December 2026</time></p>
            <p>
              Nova Sync Services is a digital marketing agency. We decide how to use information
              from visitors, prospective clients and job applicants. You can browse, request a quote
              and apply to join our team with optional analytics off.
            </p>
            <p id="cookie-settings" className="scroll-mt-28"><CookieSettingsButton className={settingsLink} /> · <a href="#privacy-requests">Make a privacy request</a></p>
          </header>

          <section>
            <h2>Enquiries and WhatsApp quotes</h2>
            <p>
              When you contact us by phone, WhatsApp or email, we use your contact details,
              business information and message to answer questions, prepare an estimate and
              discuss the work you request.
            </p>
            <p>
              The <Link href="/pricings">pricing calculator</Link> builds your estimate in your browser.
              The optional media budget stays in your browser and is excluded from the WhatsApp draft.
              Opening WhatsApp passes the draft in a link to WhatsApp, including any selected services,
              quantities and prices. WhatsApp can receive the draft even if you close it.
              Our team receives the message when you send it. You can <a href={`mailto:${businessEmail}`}>email us instead</a>.
            </p>
            <p>
              Please leave passwords, payment card details, patient records and customer lists out of
              enquiries. To stop promotional messages, reply to the message or email us.
            </p>
          </section>

          <section>
            <h2>Job applications</h2>
            <p>
              We ask for your name, phone number, email and the role you want. You can also give us your
              LinkedIn profile, experience, city, portfolio and a short introduction. We use these details
              to assess your application and contact you about recruitment.
            </p>
            <p>
              Our website sends applications, the submission time and the form source to our recruitment
              spreadsheet through a Google Sheets integration. Only include work samples you have permission to share.
            </p>
          </section>

          <section>
            <h2>Client projects and customer information</h2>
            <p>
              We use project contacts, instructions, approvals, billing records and authorised account
              access to deliver agreed work and administer the contract. Our terms require reasonable
              safeguards for information and access credentials.
            </p>
            <p>
              When a client asks us to handle leads, bookings or messaging lists on its behalf, we use
              that information for the agreed service. Clients are responsible for permission to share
              data and contact their customers. If you gave information to one of our clients, contact
              that business first. We can help route your request.
            </p>
            <p>
              Our standard agreement allows completed work to appear in our portfolio unless the client
              objects in writing. This does not authorise disclosure of confidential customer records.
              See our <Link href="/faqs">FAQs about working with Nova Sync</Link>.
            </p>
          </section>

          <section>
            <h2>When you visit the site</h2>
            <p>
              Our hosting and delivery providers, including Vercel and Cloudflare, process your IP address,
              browser information, page address and request time to deliver the site and help diagnose
              errors or abuse. Browsers that support network error reporting can send connection
              failure reports to Cloudflare even when optional analytics are off.
              Your browser may request icons from Google, which can receive connection details including your IP address.
              We serve the photos on our homepage through our site.
            </p>
            <p>
              We use session storage to remember whether the homepage introduction has played in this tab.
              We save your analytics choice, its date and the notice version in local storage. The choice
              expires after 180 days and is removed on your next visit. Clearing site data removes it sooner.
            </p>
          </section>

          <section id="analytics" className="scroll-mt-28">
            <h2>Optional analytics and cookies</h2>
            <p>
              If you allow analytics, we use Google Analytics 4 and Vercel Web Analytics to understand
              page visits and site use across devices. Google Analytics also measures when someone
              selects a service in the calculator or clicks a WhatsApp quote link. We send page paths without
              query strings or fragments. The analytics events we send exclude your application fields and quote draft. A click cannot tell us whether you sent a message.
            </p>
            <p>
              Google can process device and browser information, approximate location, page visits, events
              and identifiers. Its first party cookies <code>_ga</code> and <code>_ga_*</code> distinguish
              browsers and sessions. Google’s default lifetime is two years, subject to browser limits and
              settings. Vercel Web Analytics measures traffic without analytics cookies.
            </p>
            <p>
              Use <CookieSettingsButton className={settingsLink} /> to allow or decline both services at
              any time. Declining stops future optional measurement in this browser. It does not erase reports
              already created. You can also clear cookies in your browser or use the{" "}
              <a href="https://tools.google.com/dlpage/gaoptout">Google Analytics opt out add-on</a>.
            </p>
            <ul className="mt-4 space-y-2">
              <li><a href="https://policies.google.com/technologies/partner-sites">How Google uses information from partner sites</a></li>
              <li><a href="https://vercel.com/docs/analytics/privacy-policy">How Vercel measures visits</a></li>
            </ul>
          </section>

          <section>
            <h2>Who receives information</h2>
            <p>
              Team members and providers supporting hosting, email, recruitment and project delivery may
              handle relevant information. Google provides our email and spreadsheet tools. WhatsApp,
              LinkedIn, Instagram, Facebook and other linked platforms apply their own policies when you use them. We may
              disclose information where required by law.
            </p>
            <p>
              Providers and project teams may process information across borders, where protections can
              differ. Contact us to ask where your information is processed and what safeguards apply.
            </p>
          </section>

          <section>
            <h2>How long we need information</h2>
            <p>
              For enquiries, we consider the time needed to respond and follow up. For applications, we
              consider the recruitment process and related queries. For client records, we consider project
              delivery, handover, outstanding payments, tax and accounting duties, and any active disputes.
              Provider settings also affect how long logs, backups and analytics data remain available.
            </p>
          </section>

          <section id="privacy-requests" className="scroll-mt-28">
            <h2>Your choices and privacy requests</h2>
            <p>
              Depending on applicable law, you may request access, a copy, correction, deletion, restriction
              or transfer of your data, object to a use, withdraw consent or complain to a relevant data
              protection authority. We may need to retain some records for legal reasons.
            </p>
            <p>
              Email <a className="break-words" href={`mailto:${businessEmail}?subject=Privacy%20request`}>{businessEmail}</a>{" "}
              with the subject “Privacy request”. Tell us which enquiry, application or project you mean.
              We may need to verify your identity. Please do not attach identity documents unless requested
              through an appropriate channel.
            </p>
            <p>We will update this page and its date when our practices change.</p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
