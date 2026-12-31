import { CalendarDays, ArrowRight } from 'lucide-react'

const articles = [
  {
    category: 'Association',
    date: 'December 28, 2026',
    title: 'Punjab Football Association announces 2027 season',
    summary: 'The new season will bring expanded club participation and more matchdays across the province.',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1000&q=85',
  },
  {
    category: 'Youth',
    date: 'December 22, 2026',
    title: 'Community academies open for young footballers',
    summary: 'Coaches and volunteers are preparing a year-round development programme for promising players.',
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1000&q=85',
  },
  {
    category: 'Competition',
    date: 'December 15, 2026',
    title: 'Cup quarter-finals confirmed for February',
    summary: 'Eight clubs remain in contention as the provincial cup enters its knockout stage.',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1000&q=85',
  },
  {
    category: 'Community',
    date: 'December 9, 2026',
    title: 'Football festival brings families together',
    summary: 'Clubs, coaches and supporters gathered for a day of football, exhibitions and activities.',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1000&q=85',
  },
]

const News = () => (
    <section className="bg-slate-50 px-5 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-700">Association updates</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#0B1220] sm:text-4xl">Football News</h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">News and stories from clubs across Punjab.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <article
              key={article.title}
              className={`overflow-hidden border border-slate-200 bg-white ${index === 0 ? 'lg:col-span-2' : ''}`}
            >
              <img
                src={article.image}
                alt={article.title}
                className={`w-full object-cover ${index === 0 ? 'h-72 sm:h-96' : 'h-52'}`}
              />
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="bg-green-100 px-2.5 py-1 text-xs font-bold text-green-800">{article.category}</span>
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <CalendarDays size={14} /> {article.date}
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-bold leading-snug text-[#0B1220]">{article.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{article.summary}</p>
                <button type="button" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-green-700">
                  Read story <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
)

export default News
