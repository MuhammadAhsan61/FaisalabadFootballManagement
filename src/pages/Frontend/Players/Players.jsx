import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const players = [
  { uid: 'hamza-riaz', name: 'Hamza Riaz', position: 'Forward', club: 'Faisalabad United', number: '09', image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=85' },
  { uid: 'daniyal-ahmed', name: 'Daniyal Ahmed', position: 'Midfielder', club: 'Lahore Athletic', number: '08', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=900&q=85' },
  { uid: 'usman-tariq', name: 'Usman Tariq', position: 'Defender', club: 'Multan City FC', number: '04', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=85' },
  { uid: 'bilal-khan', name: 'Bilal Khan', position: 'Goalkeeper', club: 'Rawalpindi Rovers', number: '01', image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=85' },
]

const Players = () => (
    <section className="bg-slate-50 px-5 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-700">Player directory</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#0B1220] sm:text-4xl">Players</h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">Meet footballers representing clubs across Punjab.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {players.map((player) => (
            <article key={player.uid} className="overflow-hidden border border-slate-200 bg-white">
              <div className="relative aspect-[4/5]">
                <img src={player.image} alt={player.name} loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute right-3 top-3 bg-[#0B1220] px-3 py-1.5 text-sm font-bold text-white">#{player.number}</span>
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-green-700">{player.position}</p>
                <h2 className="mt-2 text-xl font-bold text-[#0B1220]">{player.name}</h2>
                <p className="mt-1 text-sm text-slate-500">{player.club}</p>
                <Link to={`/players/${player.uid}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#0B1220]">View Profile <ArrowUpRight size={16} /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
)

export default Players