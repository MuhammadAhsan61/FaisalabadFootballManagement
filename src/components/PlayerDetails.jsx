import React from 'react'
import {
  MapPin,
  CalendarDays,
  Shirt,
  Trophy,
  Footprints,
  Ruler,
  Weight,
  ArrowLeft
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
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
  image: 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=1200'
}

const PlayerDetails = () => {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Player Hero */}
      <section className="relative overflow-hidden bg-[#0B1220] text-white">

        <div className="absolute right-0 top-0 text-[250px] font-black leading-none text-white/[0.03]">
          {player.number}
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pt-28 md:grid-cols-2 md:pt-32">

          {/* Player Information */}
          <div className="order-2 pb-16 md:order-1 md:pb-24">

            <Link
              onClick={()=>{navigate(-1)}}
              className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-green-400"
            >
              <ArrowLeft size={17} />
              Back
            </Link>

            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-green-400">
              {player.club}
            </p>

            <p className="text-sm font-semibold uppercase tracking-widest text-slate-400">
              {player.position} / No. {player.number}
            </p>

            <h1 className="mt-4 text-5xl font-black uppercase leading-tight sm:text-6xl lg:text-7xl">
              {player.name.split(' ')[0]}
              <br />
              <span className="text-green-500">
                {player.name.split(' ').slice(1).join(' ')}
              </span>
            </h1>

            <p className="mt-6 max-w-lg leading-7 text-slate-400">
              A dedicated footballer representing {player.club}, bringing
              skill, determination, and passion to the game.
            </p>

            <div className="mt-8 flex flex-wrap gap-8">
              <div>
                <p className="text-3xl font-bold">{player.goals}</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-slate-400">
                  Goals
                </p>
              </div>

              <div>
                <p className="text-3xl font-bold">{player.assists}</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-slate-400">
                  Assists
                </p>
              </div>

              <div>
                <p className="text-3xl font-bold">{player.appearances}</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-slate-400">
                  Matches
                </p>
              </div>
            </div>

          </div>

          {/* Player Image */}
          <div className="order-1 relative h-[350px] md:order-2 md:h-[550px]">

            <img
              src={player.image}
              alt={player.name}
              className="h-full w-full object-cover object-top"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-transparent to-transparent" />

            <span className="absolute bottom-5 right-5 text-8xl font-black text-white/80">
              {player.number}
            </span>

          </div>

        </div>
      </section>

      {/* Player Information */}
      <section className="mx-auto max-w-7xl px-5 py-16">

        <div className="grid gap-10 lg:grid-cols-3">

          {/* Personal Information */}
          <div className="lg:col-span-2">

            <p className="text-sm font-bold uppercase tracking-widest text-green-600">
              Player Profile
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#0B1220]">
              Player Information
            </h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">

              <div className="flex items-center gap-4 border-b border-slate-200 pb-5">
                <MapPin className="text-green-600" size={22} />
                <div>
                  <p className="text-sm text-slate-500">Nationality</p>
                  <p className="font-semibold text-[#0B1220]">{player.nationality}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-b border-slate-200 pb-5">
                <CalendarDays className="text-green-600" size={22} />
                <div>
                  <p className="text-sm text-slate-500">Age</p>
                  <p className="font-semibold text-[#0B1220]">{player.age} Years</p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-b border-slate-200 pb-5">
                <Ruler className="text-green-600" size={22} />
                <div>
                  <p className="text-sm text-slate-500">Height</p>
                  <p className="font-semibold text-[#0B1220]">{player.height}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-b border-slate-200 pb-5">
                <Weight className="text-green-600" size={22} />
                <div>
                  <p className="text-sm text-slate-500">Weight</p>
                  <p className="font-semibold text-[#0B1220]">{player.weight}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-b border-slate-200 pb-5">
                <Shirt className="text-green-600" size={22} />
                <div>
                  <p className="text-sm text-slate-500">Jersey Number</p>
                  <p className="font-semibold text-[#0B1220]">{player.number}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-b border-slate-200 pb-5">
                <Footprints className="text-green-600" size={22} />
                <div>
                  <p className="text-sm text-slate-500">Preferred Foot</p>
                  <p className="font-semibold text-[#0B1220]">{player.preferredFoot}</p>
                </div>
              </div>

            </div>
          </div>

          {/* Club Information */}
          <div className="h-fit bg-[#0B1220] p-7 text-white">

            <Trophy size={30} className="text-green-400" />

            <p className="mt-5 text-sm uppercase tracking-widest text-green-400">
              Current Club
            </p>

            <h3 className="mt-3 text-2xl font-bold">
              {player.club}
            </h3>

            <p className="mt-4 text-sm leading-6 text-slate-400">
              Representing the club and contributing to its football journey.
            </p>

            <div className="mt-7 border-t border-white/10 pt-5">
              <p className="text-sm text-slate-400">Playing Position</p>
              <p className="mt-1 font-semibold">{player.position}</p>
            </div>

          </div>

        </div>
      </section>

    </div>
  )
}

export default PlayerDetails