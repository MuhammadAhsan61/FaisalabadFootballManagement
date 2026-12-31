import { CalendarDays, Clock3, MapPin } from 'lucide-react'

const matches = [
  { home: 'Faisalabad United', away: 'Lahore Athletic', date: 'February 6, 2027', time: '4:00 PM', venue: 'Faisalabad Football Ground', status: 'Upcoming' },
  { home: 'Multan City FC', away: 'Rawalpindi Rovers', date: 'February 13, 2027', time: '5:30 PM', venue: 'Multan Sports Stadium', status: 'Upcoming' },
  { home: 'Sialkot Sporting', away: 'Gujranwala FC', date: 'February 20, 2027', time: '4:30 PM', venue: 'Sialkot City Ground', status: 'Upcoming' },
  { home: 'Faisalabad United', away: 'Multan City FC', date: 'December 20, 2026', time: 'Full time', venue: 'Faisalabad Football Ground', status: '2 - 1' },
  { home: 'Rawalpindi Rovers', away: 'Lahore Athletic', date: 'December 18, 2026', time: 'Full time', venue: 'Rawalpindi Sports Complex', status: '0 - 0' },
]

const Matches = () => (
    <section className="bg-slate-50 px-5 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-700">Match centre</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#0B1220] sm:text-4xl">Fixtures &amp; Results</h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">Follow upcoming games and recent scores.</p>
        </div>
        <div className="mb-8 flex flex-wrap gap-2">
          {['All Matches', 'Upcoming', 'Results'].map((filter, index) => (
            <button key={filter} type="button" className={`rounded-md px-4 py-2 text-sm font-bold ${index === 0 ? 'bg-green-600 text-white' : 'border border-slate-200 bg-white text-slate-700'}`}>
              {filter}
            </button>
          ))}
        </div>
        <div className="space-y-4">
          {matches.map((match) => (
            <article key={`${match.home}-${match.away}-${match.date}`} className="border border-slate-200 bg-white p-5 sm:p-6">
              <div className="grid items-center gap-5 sm:grid-cols-[1fr_auto_1fr]">
                <h2 className="text-center text-lg font-bold text-[#0B1220] sm:text-left">{match.home}</h2>
                <div className="text-center">
                  <span className={`inline-block px-3 py-1.5 text-sm font-black ${match.status.includes('-') ? 'bg-[#0B1220] text-white' : 'bg-green-100 text-green-800'}`}>
                    {match.status}
                  </span>
                </div>
                <h2 className="text-center text-lg font-bold text-[#0B1220] sm:text-right">{match.away}</h2>
              </div>
              <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-4 text-sm text-slate-500 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-5">
                <span className="flex items-center gap-2"><CalendarDays size={15} /> {match.date}</span>
                <span className="flex items-center gap-2"><Clock3 size={15} /> {match.time}</span>
                <span className="flex items-center gap-2"><MapPin size={15} /> {match.venue}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
)

export default Matches
