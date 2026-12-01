"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section role="alert" className="mx-auto max-w-3xl px-4 py-20">
    <h1 className="mb-5 text-3xl font-bold text-ink-dark">This page could not load</h1>
    <p className="mb-8 text-gray-600">Some information is temporarily unavailable. Please try again, or contact our team if the problem continues.</p>
    <button type="button" onClick={reset} className="min-h-11 rounded-full bg-primary px-6 py-3 font-semibold text-white">Try loading again</button>
  </section>;
}
