import { CalendarDays, Trophy } from 'lucide-react'
import ClubMark from './ClubMark'

const results = [
  {
    home: { name: 'Faisalabad United', abbreviation: 'FU', color: 'green', score: 2 },
    away: { name: 'Multan City FC', abbreviation: 'MC', color: 'red', score: 1 },
    date: 'Dec 20, 2026',
    competition: 'Punjab Premier League',
  },
  {
    home: { name: 'Rawalpindi Rovers', abbreviation: 'RR', color: 'blue', score: 0 },
    away: { name: 'Lahore Athletic', abbreviation: 'LA', color: 'navy', score: 0 },
    date: 'Dec 18, 2026',
    competition: 'Punjab Cup',
  },
  {
    home: { name: 'Gujranwala FC', abbreviation: 'GF', color: 'amber', score: 1 },
    away: { name: 'Sialkot Sporting', abbreviation: 'SS', color: 'violet', score: 3 },
    date: 'Dec 14, 2026',
    competition: 'Punjab Premier League',
  },
  {
    home: { name: 'Lahore Athletic', abbreviation: 'LA', color: 'navy', score: 2 },
    away: { name: 'Faisalabad United', abbreviation: 'FU', color: 'green', score: 0 },
    date: 'Dec 10, 2026',
    competition: 'Punjab Cup',
  },
]

const LatestResults = () => (
  <section className="bg-[#0B1220] px-5 py-12 text-white sm:py-20">
    <div className="mx-auto max-w-7xl">
      <div className="mb-9">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-green-400">
          Final Whistle
        </p>
        <h2 className="text-2xl font-bold sm:text-4xl">Latest Results</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300 sm:text-base">
          Recently completed fixtures.
        </p>
      </div>

      <div
        aria-label="Latest match results"
        className="-mx-5 snap-x snap-mandatory overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex w-max gap-4 sm:contents">
          {results.map((result) => (
          <article
            key={`${result.home.name}-${result.away.name}-${result.date}`}
            className="w-[82vw] max-w-[380px] snap-start bg-white p-5 text-[#0B1220] sm:w-auto sm:max-w-none sm:p-6"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <Trophy aria-hidden="true" className="text-green-700" size={15} />
                {result.competition}
              </p>
              <span className="bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                Full Time
              </span>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
              <div className="flex flex-col items-center gap-2 text-center">
                <ClubMark
                  abbreviation={result.home.abbreviation}
                  name={result.home.name}
                  color={result.home.color}
                />
                <p className="text-sm font-semibold">{result.home.name}</p>
              </div>
              <p className="whitespace-nowrap text-2xl font-black sm:text-3xl">
                {result.home.score} <span className="px-1 text-slate-300">-</span> {result.away.score}
              </p>
              <div className="flex flex-col items-center gap-2 text-center">
                <ClubMark
                  abbreviation={result.away.abbreviation}
                  name={result.away.name}
                  color={result.away.color}
                />
                <p className="text-sm font-semibold">{result.away.name}</p>
              </div>
            </div>

            <p className="mt-5 flex items-center justify-center gap-2 border-t border-slate-100 pt-4 text-sm text-slate-500">
              <CalendarDays aria-hidden="true" size={15} />
              {result.date}
            </p>
          </article>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default LatestResults
