const photos = [
  ['Matchday action', 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=85', 'md:col-span-2 md:row-span-2'],
  ['Football stadium', 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=85', 'md:row-span-2'],
  ['Training session', 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=900&q=85', ''],
  ['Youth players', 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=85', ''],
  ['Stadium lights', 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=85', 'md:col-span-2'],
  ['Community football', 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=85', 'md:col-span-2'],
]

const Gallery = () => (
    <section className="bg-white px-5 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-600">Photo collection</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#0B1220] sm:text-4xl">Football in Punjab</h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">Matchday moments, training sessions and community events.</p>
        </div>
        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[210px]">
          {photos.map(([title, image, span]) => (
            <figure key={title} className={`group relative overflow-hidden bg-slate-200 ${span}`}>
              <img src={image} alt={title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1220]/80 px-4 pb-4 pt-10 text-sm font-bold text-white">
                {title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
)

export default Gallery
