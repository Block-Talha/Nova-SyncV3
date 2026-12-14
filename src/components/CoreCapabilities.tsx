"use client";

import { useState } from "react";
import { DemoContactPopup } from "@/components/DemoContactPopup";

export function CoreCapabilities() {
  const [isDemoPopupOpen, setIsDemoPopupOpen] = useState(false);

  return (
    <>
      <section id="partnership" className="relative scroll-mt-24 mx-auto max-w-container-max border-t border-outline-variant/10 px-4 py-16 sm:px-6 sm:py-20 lg:px-gutter lg:py-section-padding">
        <div className="mb-stack-lg text-center">
          <h2 className="font-headline-lg text-on-surface">
            From enquiry to booking
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body-lg text-on-surface-variant">
            How do you know which campaigns bring in customers? Start with these three steps.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          <div className="group border-l-4 border-primary-fixed bg-surface-dim p-6 pl-5 transition-colors hover:bg-surface-container-lowest sm:p-8 sm:pl-6">
            <span className="mb-4 block font-label-xs tracking-widest text-primary-container">
              01 / QUALIFY
            </span>
            <h3 className="mb-3 font-title-md text-on-surface transition-colors group-hover:text-primary-container">
              Agree on a qualified enquiry
            </h3>
            <p className="font-body-sm text-on-surface-variant">
              Decide what makes someone a good fit. For a gym trial, that might mean a person who can visit your branch and wants an available class.
            </p>
          </div>

          <div className="group border-l-4 border-outline-variant bg-surface-dim p-6 pl-5 transition-all hover:border-primary-fixed hover:bg-surface-container-lowest sm:p-8 sm:pl-6">
            <span className="mb-4 block font-label-xs tracking-widest text-outline-variant transition-colors group-hover:text-primary-container">
              02 / REACH
            </span>
            <h3 className="mb-3 font-title-md text-on-surface transition-colors group-hover:text-primary-container">
              Choose where to reach buyers
            </h3>
            <p className="font-body-sm text-on-surface-variant">
              Use Google Search to reach people looking for a specific service. Show a class or venue on Facebook and Instagram to introduce it to new buyers.
            </p>
          </div>

          <div className="group border-l-4 border-outline-variant bg-surface-dim p-6 pl-5 transition-all hover:border-primary-fixed hover:bg-surface-container-lowest sm:p-8 sm:pl-6">
            <span className="mb-4 block font-label-xs tracking-widest text-outline-variant transition-colors group-hover:text-primary-container">
              03 / MEASURE
            </span>
            <h3 className="mb-3 font-title-md text-on-surface transition-colors group-hover:text-primary-container">
              Follow the booking
            </h3>
            <p className="font-body-sm text-on-surface-variant">
              Count each enquiry once. Record confirmed appointments, attendance and sales separately so you can see where customers drop out.
            </p>
          </div>
        </div>

        <div className="mt-stack-lg text-center">
          <p className="mx-auto mb-6 max-w-2xl font-body-lg text-on-surface-variant">
            Working across time zones? Tell us when your team is available, who approves campaigns
            and how you want to review results. We’ll agree on a schedule before work begins.
          </p>
          <button
            type="button"
            onClick={() => setIsDemoPopupOpen(true)}
            className="w-full rounded-DEFAULT border-2 border-primary-container bg-transparent px-6 py-4 font-title-md text-sm uppercase tracking-wider text-primary-container transition-all duration-300 hover:bg-primary-container hover:text-on-primary-container hover:shadow-[0_0_20px_rgba(195,244,0,0.3)] active:scale-95 sm:w-auto sm:px-10"
          >
            Book a demo
          </button>
        </div>
      </section>

      <DemoContactPopup
        isOpen={isDemoPopupOpen}
        onClose={() => setIsDemoPopupOpen(false)}
      />
    </>
  );
}
