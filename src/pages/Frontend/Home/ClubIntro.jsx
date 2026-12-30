import { Link } from 'react-router-dom'
import { ArrowRight, Trophy, Users, ShieldCheck } from 'lucide-react'

const ClubIntroduction = () => {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2">

        {/* Left Content */}
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-600">
            About Our Association
          </p>

          <h2 className="text-3xl font-bold leading-tight text-[#0B1220] sm:text-4xl">
            Bringing Punjab Football Clubs Together
          </h2>

          <p className="mt-5 leading-7 text-slate-600">
            Punjab Football Clubs Association is dedicated to connecting
            football clubs across Punjab, promoting the sport, and creating
            opportunities for players, teams, and communities.
          </p>

          <p className="mt-4 leading-7 text-slate-600">
            Our goal is to build a stronger football community through
            collaboration, development, and a shared passion for the game.
          </p>

          <Link
            to="/teams"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            Explore Clubs
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Right Content */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=1200"
            alt="Football players playing on a football ground"
            className="h-[350px] w-full rounded-lg object-cover sm:h-[400px]"
          />

          <div className="absolute -bottom-6 left-4 right-4 grid grid-cols-3 gap-2 rounded-lg bg-[#0B1220] p-4 text-center sm:left-8 sm:right-8">
            <div>
              <Users className="mx-auto mb-2 text-green-400" size={22} />
              <p className="text-sm font-semibold text-white">Clubs</p>
            </div>

            <div>
              <Trophy className="mx-auto mb-2 text-green-400" size={22} />
              <p className="text-sm font-semibold text-white">Competitions</p>
            </div>

            <div>
              <ShieldCheck className="mx-auto mb-2 text-green-400" size={22} />
              <p className="text-sm font-semibold text-white">Development</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default ClubIntroduction
