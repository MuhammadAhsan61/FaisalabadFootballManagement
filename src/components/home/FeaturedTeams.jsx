import { ArrowRight, MapPin } from 'lucide-react'
import ClubMark from './ClubMark'

const clubs = [
  { name: 'Faisalabad United', city: 'Faisalabad', established: '2012', abbreviation: 'FU', color: 'green' },
  { name: 'Lahore Athletic', city: 'Lahore', established: '2008', abbreviation: 'LA', color: 'navy' },
  { name: 'Multan City FC', city: 'Multan', established: '2015', abbreviation: 'MC', color: 'red' },
  { name: 'Rawalpindi Rovers', city: 'Rawalpindi', established: '2010', abbreviation: 'RR', color: 'blue' },
  { name: 'Sialkot Sporting', city: 'Sialkot', established: '2017', abbreviation: 'SS', color: 'violet' },
  { name: 'Gujranwala FC', city: 'Gujranwala', established: '2014', abbreviation: 'GF', color: 'amber' },
]

const FeaturedTeams = () => (
  <section className="bg-white px-5 py-16 sm:py-20">
    <div className="mx-auto max-w-7xl">
      <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-green-600">
            Our Clubs
          </p>
          <h2 className="text-3xl font-bold text-[#0B1220] sm:text-4xl">Featured Teams</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Meet a few of the clubs bringing football to communities across Punjab.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex w-fit items-center gap-2 border-b-2 border-green-500 pb-2 text-sm font-bold text-[#0B1220] transition hover:text-green-700"
        >
          View All Clubs <ArrowRight aria-hidden="true" size={17} />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {clubs.map((club) => (
          <article
            key={club.name}
            className="flex flex-col border border-slate-200 bg-white p-5 transition-colors hover:border-green-500"
          >
            <div className="flex items-center gap-4">
              <ClubMark
                abbreviation={club.abbreviation}
                name={club.name}
                color={club.color}
                className="h-14 w-14"
              />
              <div>
                <h3 className="text-lg font-bold text-[#0B1220]">{club.name}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                  <MapPin aria-hidden="true" size={15} />
                  {club.city}
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <p className="text-sm text-slate-500">
                Established <span className="font-semibold text-slate-800">{club.established}</span>
              </p>
              <button
                type="button"
                className="text-sm font-bold text-green-700 transition hover:text-green-800"
              >
                View Club
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default FeaturedTeams
