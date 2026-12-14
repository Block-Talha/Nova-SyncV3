import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/MaterialIcon";
import clinics from "@/assets/clinic.jpg";
import wedding from "@/assets/venue.jpg";
import restaurants from "@/assets/restaurant.jpg";

const link = "mt-2 inline-block text-sm font-bold text-primary-fixed underline underline-offset-4 hover:text-white";

export function TargetedSectors() {
  return (
    <section
      id="solutions"
      className="mx-auto scroll-mt-20 max-w-container-max border-t border-outline-variant/10 px-4 py-16 sm:px-6 sm:py-20 lg:px-gutter lg:py-section-padding"
    >
      <div className="mb-stack-lg flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div>
          <span className="mb-4 block font-label-xs uppercase tracking-[0.3em] text-primary-container">
            Precision Targeting
          </span>
          <h2 className="font-headline-lg text-on-surface">
            Industries
          </h2>
        </div>
        <p className="max-w-md font-body-lg text-on-surface-variant">
          From clinic appointments to venue tours, each business needs a
          different way to turn enquiries into bookings.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 auto-rows-[minmax(180px,auto)] sm:auto-rows-[minmax(200px,auto)] md:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/services/meta-ads"
          className="group relative overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container-low transition-colors hover:border-primary-fixed/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-fixed lg:col-span-2"
        >
          <Image
            src="/images/industry-ecommerce.webp"
            alt=""
            fill
            unoptimized
            className="object-cover object-[75%_center] opacity-80 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-dim via-surface-dim/60 to-transparent" />
          <div className="relative flex h-full flex-col items-start justify-end p-5 sm:p-6 lg:p-8">
            <MaterialIcon name="shopping_bag" className="mb-auto text-3xl text-primary-container" />
            <h3 className="font-title-md text-on-surface">E-commerce</h3>
            <span className={link}>Plan ads for your online store</span>
          </div>
        </Link>

        <div
          aria-label="Digital marketing services for private clinics"
          className="group relative overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container-low transition-colors hover:border-primary-fixed/50 lg:col-span-2 lg:row-span-2"
        >
          <Image
            src={clinics}
            alt=""
            loading="lazy"
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-luminosity transition-opacity duration-500 group-hover:opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-surface-dim/80 to-transparent" />
          <div className="relative flex h-full w-full flex-col justify-end p-5 sm:p-6 lg:p-8">
            <div className="mb-4 flex items-center gap-4">
              <div className="rounded-full border border-white/10 bg-surface/50 p-2 backdrop-blur-md sm:p-3">
                <span className="material-symbols-outlined text-primary-container">
                  medical_services
                </span>
              </div>
              <h3 className="font-title-md text-on-surface">
                Private Clinics
              </h3>
            </div>
            <p className="max-w-md font-body-sm text-on-surface-variant">
              Help visitors find opening hours, directions and a way to request an appointment.
            </p>
            <Link className={link} href="/services/local-seo">Plan local search for a clinic</Link>
          </div>
        </div>

        <div
          aria-label="Gym and fitness center marketing agency"
          className="group relative overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container-low transition-colors hover:border-primary-fixed/50"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-surface-container-highest to-surface-dim opacity-80 transition-opacity group-hover:opacity-100" />
          <div className="relative flex h-full flex-col justify-end p-5 sm:p-6">
            <span className="material-symbols-outlined mb-auto text-3xl text-on-surface transition-colors group-hover:text-primary-container">
              fitness_center
            </span>
            <h3 className="mt-4 font-title-md text-on-surface">
              Gyms & Fitness
            </h3>
            <Link className={link} href="/services/meta-ads">Plan a gym trial campaign</Link>
          </div>
        </div>

        <div
          aria-label="Wedding venue and banquet hall marketing"
          className="group relative overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container-low transition-colors hover:border-primary-fixed/50"
        >
          <Image
            src={wedding}
            alt=""
            loading="lazy"
            sizes="(min-width: 1280px) 290px, (min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity transition-opacity duration-500 group-hover:opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dim to-transparent" />
          <div className="relative flex h-full flex-col justify-end p-5 sm:p-6">
            <span className="material-symbols-outlined mb-auto text-3xl text-primary-container drop-shadow-lg">
              celebration
            </span>
            <h3 className="mt-4 font-title-md text-on-surface">
              Wedding Venues
            </h3>
            <Link className={link} href="/services/google-ads">Reach couples looking for venue tours</Link>
          </div>
        </div>

        <div
          aria-label="Coaching institute and education marketing"
          className="group relative overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container-low transition-colors hover:border-primary-fixed/50"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-surface-dim to-surface-container-highest opacity-80 transition-opacity group-hover:opacity-100" />
          <div className="relative flex h-full flex-col justify-end p-5 sm:p-6">
            <span className="material-symbols-outlined mb-auto text-3xl text-on-surface transition-colors group-hover:text-primary-container">
              school
            </span>
            <h3 className="mt-4 font-title-md text-on-surface">
              Coaching Institutes
            </h3>
            <Link className={link} href="/services/web-design">Build an admissions page</Link>
          </div>
        </div>

        <div
          aria-label="Restaurant and cafe digital marketing"
          className="group relative overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container-low transition-colors hover:border-primary-fixed/50"
        >
          <Image
            src={restaurants}
            alt=""
            loading="lazy"
            sizes="(min-width: 1280px) 290px, (min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity transition-opacity duration-500 group-hover:opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dim to-transparent" />
          <div className="relative flex h-full flex-col justify-end p-5 sm:p-6">
            <span className="material-symbols-outlined mb-auto text-3xl text-primary-container drop-shadow-lg">
              restaurant
            </span>
            <h3 className="mt-4 font-title-md text-on-surface">
              Luxury Restaurants
            </h3>
            <Link className={link} href="/services/whatsapp-automation">Take reservations on WhatsApp</Link>
          </div>
        </div>

        <div
          aria-label="Real estate lead generation and property marketing"
          className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container-low p-5 transition-colors hover:border-primary-fixed/50 sm:p-6 md:col-span-2 lg:p-8"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-highest to-surface-dim opacity-80 transition-opacity group-hover:opacity-100" />
          <div className="relative z-10 flex min-w-0 items-center gap-4 sm:gap-6">
            <div className="shrink-0 rounded-lg border border-outline-variant/30 bg-surface-dim p-3 sm:p-4">
              <span className="material-symbols-outlined text-3xl text-on-surface transition-colors group-hover:text-primary-container sm:text-4xl">
                domain
              </span>
            </div>
            <div className="min-w-0">
              <h3 className="font-title-md text-on-surface">
                Real Estate Developers
              </h3>
              <p className="mt-1 font-body-sm text-on-surface-variant">
                Invite buyers to request a viewing.
              </p>
              <Link className={link} href="/services/meta-ads">Advertise property viewings</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
