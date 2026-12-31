import React from 'react'
import { ArrowLeft, ArrowUpRight, Shirt } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const clubName = 'Faisalabad United FC'

const players = [
  {
    id: 1,
    name: 'Muhammad Ali',
    firstName: 'MUHAMMAD',
    lastName: 'ALI',
    position: 'Forward',
    number: '10',
    image: 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=700'
  },
  {
    id: 2,
    name: 'Hassan Ahmed',
    firstName: 'HASSAN',
    lastName: 'AHMED',
    position: 'Midfielder',
    number: '08',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=700'
  },
  {
    id: 3,
    name: 'Usman Khan',
    firstName: 'USMAN',
    lastName: 'KHAN',
    position: 'Defender',
    number: '04',
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=700'
  },
  {
    id: 4,
    name: 'Ahmed Raza',
    firstName: 'AHMED',
    lastName: 'RAZA',
    position: 'Goalkeeper',
    number: '01',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=700'
  },
  {
    id: 5,
    name: 'Bilal Hussain',
    firstName: 'BILAL',
    lastName: 'HUSSAIN',
    position: 'Forward',
    number: '11',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=700'
  },
  {
    id: 6,
    name: 'Hamza Malik',
    firstName: 'HAMZA',
    lastName: 'MALIK',
    position: 'Midfielder',
    number: '06',
    image: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?w=700'
  }
]

const ClubPlayers = () => {
  const navigation = useNavigate()
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5">

        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-5 border-b border-slate-200 pb-8 sm:flex-row sm:items-end">

          <div>
            <Link
              to="/clubs"
              className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-green-700"
            >
              <ArrowLeft aria-hidden="true" size={17} />
              Back to clubs
            </Link>

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-green-600">
              {clubName} · Squad 2026
            </p>

            <h2 className="text-4xl font-extrabold uppercase tracking-tight text-[#0B1220] sm:text-5xl">
              Meet The <span className="text-green-600">Players</span>
            </h2>

            <p className="mt-3 text-slate-500">
              The talent and passion behind {clubName}.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-4xl font-extrabold text-[#0B1220]">
              06
            </span>
            <span className="text-xs font-semibold uppercase leading-5 tracking-wider text-slate-500">
              Squad<br />Players
            </span>
          </div>

        </div>

        {/* Players Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {players.map((player) => (
            <div
            onClick={()=>{navigation(`/players/${player.id}`)}}
              key={player.id}
              className="group relative h-[390px] overflow-hidden bg-[#0B1220]"
            >

              {/* Player Image */}
              <img
                src={player.image}
                alt={player.name}
                className="absolute inset-0 h-full w-full object-cover object-top opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111f] via-[#07111f]/20 to-transparent" />

              {/* Jersey Number */}
              <div className="absolute right-5 top-4 text-6xl font-black text-white/30 transition group-hover:text-green-400/70">
                {player.number}
              </div>

              {/* Player Position */}
              <div className="absolute left-5 top-5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                {player.position}
              </div>

              {/* Player Information */}
              <div className="absolute bottom-0 left-0 w-full p-6">

                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-green-400">
                  {clubName}
                </p>

                <h3 className="text-2xl font-extrabold uppercase text-white">
                  {player.firstName}
                  <br />
                  {player.lastName}
                </h3>

                <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-4">

                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Shirt size={17} />
                    No. {player.number}
                  </div>

                  <button className="flex h-9 w-9 items-center justify-center rounded-full bg-green-500 text-white transition hover:bg-white hover:text-[#0B1220]">
                    <ArrowUpRight size={20} />
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default ClubPlayers
