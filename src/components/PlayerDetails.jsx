import {
  ArrowLeft,
  CalendarDays,
  Footprints,
  MapPin,
  Ruler,
  Shirt,
  Trophy,
  Weight,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const player = {
  name: 'Muhammad Ali',
  number: '10',
  position: 'Forward',
  club: 'Faisalabad United FC',
  nationality: 'Pakistan',
  age: 23,
  height: '5 ft 10 in',
  weight: '72 kg',
  preferredFoot: 'Right',
  appearances: 32,
  goals: 18,
  assists: 9,
  image: 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=1200',
}

const profileFacts = [
  { label: 'Nationality', value: player.nationality, Icon: MapPin },
  { label: 'Age', value: `${player.age} years`, Icon: CalendarDays },
  { label: 'Height', value: player.height, Icon: Ruler },
  { label: 'Weight', value: player.weight, Icon: Weight },
  { label: 'Jersey number', value: `#${player.number}`, Icon: Shirt },
  { label: 'Preferred foot', value: player.preferredFoot, Icon: Footprints },
]

const seasonStats = [
  { label: 'Appearances', value: player.appearances },
  { label: 'Goals', value: player.goals },
  { label: 'Assists', value: player.assists },
]

const PlayerDetails = () => (
  <div className="bg-slate-50">
    <section className="overflow-hidden bg-[#0B1220] text-white">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-8 sm:px-8 sm:pb-14">
        <Link
          to="/players"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-green-400"
        >
          <ArrowLeft aria-hidden="true" size={17} />
          All players
        </Link>

        <div className="mt-8 grid items-center gap-8 md:grid-cols-[1fr_0.8fr] lg:gap-14">
          <div className="order-2 md:order-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-green-500/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-green-400">
                {player.position}
              </span>
              <span className="text-sm font-medium text-slate-400">{player.club}</span>
            </div>

            <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              {player.name}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
              A dedicated {player.position.toLowerCase()} representing {player.club}, bringing
              skill, determination, and passion to every match.
            </p>

            <div className="mt-8 grid max-w-lg grid-cols-3 border-y border-white/10 py-5">
              {seasonStats.map((stat) => (
                <div key={stat.label} className="px-3 first:pl-0">
                  <p className="text-3xl font-extrabold text-white sm:text-4xl">{stat.value}</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative order-1 mx-auto h-[300px] w-full max-w-md overflow-hidden bg-slate-800 md:order-2 md:h-[430px]">
            <img
              src={player.image}
              alt={`${player.name}, ${player.position} for ${player.club}`}
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/80 via-transparent to-transparent" />
            <span
              aria-label={`Jersey number ${player.number}`}
              className="absolute bottom-3 right-5 text-7xl font-black leading-none text-white/90 sm:text-8xl"
            >
              {player.number}
            </span>
          </div>
        </div>
      </div>
    </section>

    <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1fr_340px]">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-700">
          Player profile
        </p>
        <h2 className="mt-2 text-2xl font-bold text-[#0B1220] sm:text-3xl">
          Personal information
        </h2>

        <dl className="mt-6 grid gap-x-8 sm:grid-cols-2">
          {profileFacts.map(({ label, value, Icon }) => (
            <div key={label} className="flex items-center gap-4 border-b border-slate-200 py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-green-50 text-green-700">
                <Icon aria-hidden="true" size={19} />
              </span>
              <div>
                <dt className="text-xs font-medium text-slate-500">{label}</dt>
                <dd className="mt-1 text-sm font-bold text-[#0B1220]">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      <aside className="h-fit bg-[#0B1220] p-6 text-white sm:p-7">
        <div className="flex h-11 w-11 items-center justify-center bg-green-500/15 text-green-400">
          <Trophy aria-hidden="true" size={22} />
        </div>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-green-400">
          Current club
        </p>
        <h2 className="mt-2 text-2xl font-bold">{player.club}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          Representing Faisalabad and contributing to the growth of football in the region.
        </p>
        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="text-xs font-medium text-slate-400">Squad role</p>
          <p className="mt-1 font-semibold">{player.position} · No. {player.number}</p>
        </div>
        <Link
          to="/clubs"
          className="mt-6 inline-flex text-sm font-bold text-green-400 transition hover:text-green-300"
        >
          Explore clubs
        </Link>
      </aside>
    </section>
  </div>
)

export default PlayerDetails
