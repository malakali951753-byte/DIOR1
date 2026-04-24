function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-pink-200/45 blur-3xl" />
        <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-amber-100/45 blur-3xl" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="order-2 flex justify-center lg:order-1">
          <div className="group relative h-[420px] w-full max-w-sm overflow-hidden rounded-3xl border border-rose-200/70 bg-gradient-to-br from-pink-100 via-rose-50 to-amber-50 p-4 shadow-[0_24px_80px_-26px_rgba(190,24,93,0.32)]">
            <div className="flex h-full items-center justify-center rounded-3xl border border-rose-200/70 bg-white/75">
              <p className="text-center text-sm tracking-[0.24em] text-rose-700">
                SIGNATURE PERFUME IMAGE
              </p>
            </div>
            <div className="absolute right-5 top-5 rounded-full border border-amber-200 bg-amber-50/85 px-4 py-1 text-xs tracking-[0.2em] text-amber-700">
              ROSE GOLD
            </div>
          </div>
        </div>

        <div className="order-1 text-center lg:order-2 lg:text-left">
          <span className="inline-block rounded-full border border-rose-200 bg-white/80 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-rose-700">
            THE ART OF FEMININE FRAGRANCE
          </span>
          <h1 className="mt-6 text-5xl font-semibold leading-tight text-rose-950 sm:text-6xl lg:text-7xl">
            The New Bloom
            <span className="block bg-gradient-to-r from-fuchsia-700 via-pink-600 to-rose-500 bg-clip-text text-transparent">
              of Dior Elegance
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-rose-800/90 sm:text-lg lg:mx-0">
            Discover an enchanting expression of couture fragrance - soft petals,
            sparkling notes, and timeless sophistication in every drop.
          </p>
          <button className="mt-8 rounded-full bg-gradient-to-r from-rose-600 via-pink-500 to-amber-300 px-8 py-3 text-sm font-semibold tracking-[0.08em] text-white shadow-lg shadow-pink-300/50 hover:-translate-y-0.5 hover:shadow-xl">
            SHOP NOW
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
