import { CalendarDays, Clock3, MapPin } from 'lucide-react'
import ClubMark from './ClubMark'

const matches = [
  {
    home: { name: 'Faisalabad United', abbreviation: 'FU', color: 'green' },
    away: { name: 'Lahore Athletic', abbreviation: 'LA', color: 'navy' },
    date: 'Sat, Feb 6, 2027',
    time: '4:00 PM',
    venue: 'Faisalabad Football Ground',
    competition: 'Punjab Premier League',
  },
  {
    home: { name: 'Multan City FC', abbreviation: 'MC', color: 'red' },
    away: { name: 'Rawalpindi Rovers', abbreviation: 'RR', color: 'blue' },
    date: 'Sat, Feb 13, 2027',
    time: '5:30 PM',
    venue: 'Multan Sports Stadium',
    competition: 'Punjab Premier League',
  },
  {
    home: { name: 'Sialkot Sporting', abbreviation: 'SS', color: 'violet' },
    away: { name: 'Gujranwala FC', abbreviation: 'GF', color: 'amber' },
    date: 'Sat, Feb 20, 2027',
    time: '4:30 PM',
    venue: 'Sialkot City Ground',
    competition: 'Punjab Cup',
  },
  {
    home: { name: 'Lahore Athletic', abbreviation: 'LA', color: 'navy' },
    away: { name: 'Multan City FC', abbreviation: 'MC', color: 'red' },
    date: 'Sat, Feb 27, 2027',
    time: '6:00 PM',
    venue: 'Lahore Football Arena',
    competition: 'Punjab Premier League',
  },
]

const UpcomingMatches = () => (
  <section className="bg-white px-5 py-16 sm:py-20">
    <div className="mx-auto max-w-7xl">
      <div className="mb-9">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-green-600">
          On the Calendar
        </p>
        <h2 className="text-3xl font-bold text-[#0B1220] sm:text-4xl">Upcoming Matches</h2>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">
          Mark your calendar for the next fixtures across the association.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {matches.map((match) => (
          <article key={`${match.home.name}-${match.away.name}`} className="border border-slate-200 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {match.competition}
              </p>
              <span className="bg-green-100 px-2.5 py-1 text-xs font-bold text-green-800">
                Upcoming
              </span>
            </div>

            <div className="my-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
              <div className="flex flex-col items-center gap-2 text-center">
                <ClubMark
                  abbreviation={match.home.abbreviation}
                  name={match.home.name}
                  color={match.home.color}
                />
                <h3 className="text-sm font-bold text-[#0B1220] sm:text-base">{match.home.name}</h3>
              </div>
              <span className="text-sm font-black tracking-widest text-slate-400">VS</span>
              <div className="flex flex-col items-center gap-2 text-center">
                <ClubMark
                  abbreviation={match.away.abbreviation}
                  name={match.away.name}
                  color={match.away.color}
                />
                <h3 className="text-sm font-bold text-[#0B1220] sm:text-base">{match.away.name}</h3>
              </div>
            </div>

            <div className="grid gap-2 border-t border-slate-100 pt-4 text-sm text-slate-600 sm:grid-cols-2">
              <p className="flex items-center gap-2">
                <CalendarDays aria-hidden="true" className="text-green-700" size={16} />
                {match.date}
              </p>
              <p className="flex items-center gap-2">
                <Clock3 aria-hidden="true" className="text-green-700" size={16} />
                {match.time}
              </p>
              <p className="flex items-center gap-2 sm:col-span-2">
                <MapPin aria-hidden="true" className="shrink-0 text-green-700" size={16} />
                {match.venue}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default UpcomingMatches
