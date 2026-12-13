"use client";

import Link from "next/link";

export default function CalculatorError() {
  return (
    <main className="relative mx-auto max-w-xl px-4 py-24">
      <h1 className="font-headline text-headline-lg">The calculator couldn’t load</h1>
      <p className="mt-4">Refresh this page to try again, or return to Growth Services.</p>
      <Link className="mt-6 inline-block text-primary-fixed underline" href="/#pricing">Back to services</Link>
    </main>
  );
}
