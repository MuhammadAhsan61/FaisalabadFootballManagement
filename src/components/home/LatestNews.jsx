import { ArrowRight, CalendarDays } from 'lucide-react'

const articles = [
  {
    category: 'Community',
    date: 'December 18, 2026',
    title: 'Local clubs bring a new generation of players to the pitch',
    summary: 'A look at the coaches, volunteers, and young players helping their local football communities grow.',
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1000&q=85',
    alt: 'Football match in progress on a green pitch',
  },
  {
    category: 'Competition',
    date: 'December 12, 2026',
    title: 'Weekend fixtures set for an exciting round of football',
    summary: 'Clubs prepare for a busy weekend as teams meet across the province.',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1000&q=85',
    alt: 'Football players competing for possession',
  },
  {
    category: 'Development',
    date: 'December 5, 2026',
    title: 'Building stronger foundations for grassroots football',
    summary: 'Community football starts with access, teamwork, and opportunities for players to develop.',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1000&q=85',
    alt: 'Football stadium and pitch',
  },
]

const LatestNews = () => (
  <section className="bg-[#F8FAFC] px-5 py-16 sm:py-20">
    <div className="mx-auto max-w-7xl">
      <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-green-600">
            From the Association
          </p>
          <h2 className="text-3xl font-bold text-[#0B1220] sm:text-4xl">Latest News</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Stories, updates, and moments from the football community.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex w-fit items-center gap-2 text-sm font-bold text-green-700 transition hover:text-green-800"
        >
          All News <ArrowRight aria-hidden="true" size={17} />
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {articles.map((article) => (
          <article key={article.title} className="group overflow-hidden border border-slate-200 bg-white">
            <div className="aspect-[16/10] overflow-hidden bg-slate-200">
              <img
                src={article.image}
                alt={article.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold">
                <span className="bg-green-100 px-2.5 py-1 text-green-800">{article.category}</span>
                <span className="flex items-center gap-1.5 text-slate-500">
                  <CalendarDays aria-hidden="true" size={14} />
                  {article.date}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold leading-snug text-[#0B1220]">{article.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{article.summary}</p>
              <button
                type="button"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-green-700 transition hover:text-green-800"
              >
                Read More <ArrowRight aria-hidden="true" size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default LatestNews
