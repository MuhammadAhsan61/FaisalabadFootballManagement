import { ArrowUpRight } from 'lucide-react'

const players = [
  {
    name: 'Hamza Riaz',
    position: 'Forward',
    club: 'Faisalabad United',
    number: '09',
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Daniyal Ahmed',
    position: 'Midfielder',
    club: 'Lahore Athletic',
    number: '08',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Usman Tariq',
    position: 'Defender',
    club: 'Multan City FC',
    number: '04',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Bilal Khan',
    position: 'Goalkeeper',
    club: 'Rawalpindi Rovers',
    number: '01',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=85',
  },
]

const FeaturedPlayers = () => (
  <section className="bg-[#F8FAFC] px-5 py-16 sm:py-20">
    <div className="mx-auto max-w-7xl">
      <div className="mb-9 max-w-2xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-green-600">
          Players to Watch
        </p>
        <h2 className="text-3xl font-bold text-[#0B1220] sm:text-4xl">Featured Players</h2>
        <p className="mt-3 leading-7 text-slate-600">
          Get to know some of the players bringing skill and spirit to the pitch.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {players.map((player) => (
          <article key={player.name} className="group overflow-hidden border border-slate-200 bg-white">
            <div className="relative aspect-[4/5] overflow-hidden bg-slate-200">
              <img
                src={player.image}
                alt={`Football player representing ${player.club}`}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 bg-[#0B1220] px-3 py-1.5 text-sm font-bold text-white">
                #{player.number}
              </span>
            </div>
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-green-700">
                {player.position}
              </p>
              <h3 className="mt-2 text-xl font-bold text-[#0B1220]">{player.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{player.club}</p>
              <button
                type="button"
                aria-label={`View ${player.name}'s profile`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#0B1220] transition hover:text-green-700"
              >
                Player Profile <ArrowUpRight aria-hidden="true" size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default FeaturedPlayers
