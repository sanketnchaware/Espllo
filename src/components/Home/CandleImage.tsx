export default function CandleImage() {
  return (
    <div className="w-full bg-[#f3eee7] text-[#2b2b2b]">
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        {/* Hero Panel */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#d7b39a] via-[#caa48a] to-[#6f6057]">
          {/* Big Title */}
          <h1 className="pointer-events-none select-none px-6 pt-10 text-center text-4xl font-extrabold tracking-tight text-white drop-shadow sm:text-6xl md:text-7xl">
            Fragrance Room
          </h1>

          {/* Product images */}
          <div className="relative mx-auto mt-8 flex h-[360px] max-w-3xl items-center justify-center sm:h-[440px] md:h-[520px]">
            {/* Back card */}
            <img
              src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=1400&auto=format&fit=crop"
              alt="Packaging card"
              className="absolute left-8 top-6 w-72 -rotate-15 rounded-xl object-cover shadow-xl ring-1 ring-black/10 sm:left-16 sm:w-80"
              loading="lazy"
            />
            {/* Front jar */}
            <img
              src="https://images.unsplash.com/photo-1604881987921-6208b0c77b8c?q=80&w=1400&auto=format&fit=crop"
              alt="Scented candle jar"
              className="relative z-10 w-80 rotate-12 rounded-2xl object-cover shadow-2xl ring-1 ring-black/10 sm:w-[22rem]"
              loading="lazy"
            />
          </div>

          {/* CTA */}
          <div className="mb-12 flex items-center justify-center">
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white shadow-md transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/60"
            >
              Find Product
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
