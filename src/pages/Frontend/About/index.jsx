import { ShieldCheck, Target, Users } from 'lucide-react'

const values = [
  { icon: Users, title: 'Community', text: 'Connecting clubs, players and supporters across Punjab.' },
  { icon: Target, title: 'Development', text: 'Creating pathways for players, coaches and grassroots teams.' },
  { icon: ShieldCheck, title: 'Integrity', text: 'Promoting fair play, inclusion and responsible governance.' },
]

const About = () => (
    <>
    <section className="bg-white px-5 py-10 sm:py-14">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-600">Our Association</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#0B1220] sm:text-4xl">Growing football across Punjab</h1>
          <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">Punjab Football Clubs Association connects clubs, supports players and helps organise competitions throughout the province.</p>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">Our programmes support youth development, coach education, club operations and match organisation.</p>
        </div>
        <img src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=85" alt="Football ground" className="h-72 w-full object-cover sm:h-96" />
      </div>
    </section>
    <section className="bg-slate-50 px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center"><p className="text-sm font-bold uppercase tracking-[0.18em] text-green-600">What We Believe</p><h2 className="mt-2 text-3xl font-bold text-[#0B1220]">Our Values</h2></div>
        <div className="grid gap-5 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <article key={title} className="border border-slate-200 bg-white p-6 text-center">
              <Icon className="mx-auto text-green-600" size={32} />
              <h3 className="mt-4 text-xl font-bold text-[#0B1220]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  </>
)

export default About