import { useNavigate } from 'react-router-dom'
import SectionPage from '../SectionPage'
import { MapPin, CalendarDays, ArrowRight } from 'lucide-react'

const clubs = [
  {
    id: 1,
    name: 'Faisalabad United FC',
    city: 'Faisalabad',
    founded: '2015',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600',
    description: 'A football club focused on developing local football talent.'
  },
  {
    id: 2,
    name: 'Lahore Football Club',
    city: 'Lahore',
    founded: '2012',
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600',
    description: 'Promoting competitive football and supporting young players.'
  },
  {
    id: 3,
    name: 'Multan City FC',
    city: 'Multan',
    founded: '2018',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600',
    description: 'Building a strong football community through teamwork.'
  },
  {
    id: 4,
    name: 'Sialkot Strikers FC',
    city: 'Sialkot',
    founded: '2016',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600',
    description: 'Dedicated to excellence, discipline, and football development.'
  },
  {
    id: 5,
    name: 'Rawalpindi Warriors FC',
    city: 'Rawalpindi',
    founded: '2014',
    image: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?w=600',
    description: 'Encouraging young footballers to achieve their potential.'
  },
  {
    id: 6,
    name: 'Gujranwala Football Club',
    city: 'Gujranwala',
    founded: '2019',
    image: 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=600',
    description: 'Representing the passion and spirit of football in Gujranwala.'
  }
]

const Clubs = () => {
  const navigate = useNavigate()
  return (
    <>
      <SectionPage
        title="Football Clubs"
        description="Explore football clubs across Punjab and discover the teams contributing to the growth of the game."
      />

      <section className="bg-slate-50 px-5 py-16">
        <div className="mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-green-600">
              Club Directory
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#0B1220]">
              Explore Our Clubs
            </h2>

            <p className="mt-3 max-w-2xl text-slate-600">
              Discover football clubs, their locations, and their contribution
              to the football community across Punjab.
            </p>
          </div>

          {/* Clubs Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {clubs.map((club) => (
              <div
              onClick={()=>{navigate(`/clubs/${club.id}`)}}
                key={club.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >

                {/* Club Image */}
                <div className="h-52 overflow-hidden">
                  <img
                    src={club.image}
                    alt={club.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>

                {/* Club Details */}
                <div className="p-5">

                  <h3 className="text-xl font-bold text-[#0B1220]">
                    {club.name}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {club.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-slate-100 pt-4">

                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <MapPin size={16} className="text-green-600" />
                      {club.city}
                    </div>

                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <CalendarDays size={16} className="text-green-600" />
                      {club.founded}
                    </div>

                  </div>

                  <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-[#0B1220] px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-600">
                    View Club
                    <ArrowRight size={16} />
                  </button>

                </div>
              </div>
            ))}

          </div>

        </div>
      </section>
    </>
  )
}

export default Clubs