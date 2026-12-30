import { Link } from 'react-router-dom'
import { ArrowLeft, CircleDashed } from 'lucide-react'

const SectionPage = ({ title, description, emptyMessage }) => {
  return (
    <main className="flex-1 bg-slate-50">
      <section className="bg-[#0B1220] px-5 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-green-400">
            Punjab Football Clubs Association
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-300 sm:text-lg">
            {description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:py-20">
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-10">
          <CircleDashed aria-hidden="true" className="mb-5 h-10 w-10 text-green-600" />
          <h2 className="text-xl font-semibold text-slate-900">{emptyMessage}</h2>
          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            Back to home
          </Link>
        </div>
      </section>
    </main>
  )
}

export default SectionPage
