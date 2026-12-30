const images = [
  {
    alt: 'Players taking part in a football match',
    src: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=85',
    className: 'md:col-span-2 md:row-span-2',
  },
  {
    alt: 'Football stadium ready for a match',
    src: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=85',
    className: 'md:row-span-2',
  },
  {
    alt: 'Football on a green pitch',
    src: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=85',
    className: '',
  },
  {
    alt: 'Football players training together',
    src: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=900&q=85',
    className: '',
  },
  {
    alt: 'Football match under stadium lights',
    src: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=85',
    className: 'md:col-span-2',
  },
  {
    alt: 'A football resting on the field',
    src: 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=85',
    className: 'md:col-span-2',
  },
]

const GalleryPreview = () => (
  <section className="bg-white px-5 py-16 sm:py-20">
    <div className="mx-auto max-w-7xl">
      <div className="mb-9">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-green-600">
          Through the Lens
        </p>
        <h2 className="text-3xl font-bold text-[#0B1220] sm:text-4xl">Football in Focus</h2>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">
          A glimpse of the energy, teamwork, and community around the game.
        </p>
      </div>

      <div className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[180px] md:auto-rows-[190px] md:grid-cols-4">
        {images.map((image) => (
          <figure
            key={image.src}
            className={`group relative overflow-hidden bg-slate-200 ${image.className}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1220]/75 to-transparent px-4 pb-3 pt-8 text-sm font-semibold text-white">
              Punjab Football
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
)

export default GalleryPreview
