const collections = [
  {
    name: "Miss Dior Blooming Bouquet",
    description:
      "A delicate bouquet of peony and rose, luminous and endlessly romantic.",
    accent: "from-pink-200 via-rose-100 to-amber-50",
  },
  {
    name: "J'adore L'Or",
    description:
      "Golden florals meet sensual warmth in a fragrance crafted like liquid jewelry.",
    accent: "from-amber-100 via-rose-100 to-pink-100",
  },
  {
    name: "Poison Girl",
    description:
      "Bold and magnetic, blending rich vanilla and floral tones with chic confidence.",
    accent: "from-fuchsia-200 via-pink-200 to-rose-100",
  },
  {
    name: "La Collection Privée",
    description:
      "An exclusive haute parfumerie line inspired by Dior's couture heritage.",
    accent: "from-rose-100 via-pink-50 to-amber-50",
  },
];

function CollectionGrid() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mb-10 text-center">
        <span className="text-xs font-semibold tracking-[0.2em] text-rose-700">
          CURATED PERFUME LINES
        </span>
        <h2 className="mt-3 text-4xl font-semibold text-rose-950 sm:text-5xl">
          Discover the Collection
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {collections.map((item) => (
          <article
            key={item.name}
            className="group overflow-hidden rounded-3xl border border-rose-200/70 bg-white/75 shadow-[0_18px_60px_-30px_rgba(190,24,93,0.35)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
          >
            <div
              className={`flex h-48 items-center justify-center bg-gradient-to-br ${item.accent}`}
            >
              <p className="text-center text-xs tracking-[0.2em] text-rose-700">
                PERFUME IMAGE PLACEHOLDER
              </p>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-rose-900">{item.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-rose-800/90">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CollectionGrid;
