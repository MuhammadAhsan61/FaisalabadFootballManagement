import { ArrowRight } from 'lucide-react'

const HomeCTA = () => (
  <section className="bg-green-600 px-5 py-12 text-white sm:py-20">
    <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
      <div className="max-w-3xl">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-green-100">
          Join the Community
        </p>
        <h2 className="text-2xl font-bold leading-tight sm:text-4xl">
          Be Part of Punjab Football&apos;s Future
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-green-50 sm:text-base">
          Support clubs and help develop football across Punjab.
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-3">
        <button
          type="button"
          className="inline-flex items-center gap-2 bg-white px-5 py-3 text-sm font-bold text-[#0B1220] transition hover:bg-green-50"
        >
          Explore Clubs <ArrowRight aria-hidden="true" size={17} />
        </button>
        <button
          type="button"
          className="border border-white/80 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
        >
          Contact Us
        </button>
      </div>
    </div>
  </section>
)

export default HomeCTA
