export default function Features() {
  const features = [
    {
      title: "Durable",
      desc: "The life of the candle reaches 6 months since it is used and still feels the smell.",
      img: "https://images.unsplash.com/photo-1504542982118-59308b40fe0c?q=80&w=1400&auto=format&fit=crop",
      alt: "Candle and accessories on a tray",
    },
    {
      title: "Calm",
      desc: "The aroma emitted by the candles soothes the feeling and the room is of course very durable.",
      img: "https://images.unsplash.com/photo-1604881987921-6208b0c77b8c?q=80&w=1400&auto=format&fit=crop",
      alt: "Hands near a candle and flowers",
    },
    {
      title: "Handcrafted",
      desc: "We make products with quality materials so you get a very good product.",
      img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1400&auto=format&fit=crop",
      alt: "Candle jar and reed diffuser on books",
    },
    {
      title: "Aromatic",
      desc: "Premium essential oils deliver a smooth, lasting fragrance for your space.",
      img: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?q=80&w=1400&auto=format&fit=crop",
      alt: "Woman holding a cup and lighting a candle",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-[#f3eee7] text-[#2b2b2b]">
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Top banner image */}
        <section className="mb-6">
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?q=80&w=1800&auto=format&fit=crop"
              alt="Autumn leaves and natural elements flatlay"
              className="h-56 w-full object-cover sm:h-80"
              loading="lazy"
            />
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#4b4b4b]">
            We make products with quality materials so you get a very good
            product
          </p>
        </section>

        {/* Feature grid */}
        <section className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
          {features.map((feat, i) => (
            <article
              key={i}
              className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={feat.img}
                  alt={feat.alt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
              <h3 className="mt-3 font-semibold tracking-tight">
                {feat.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-[#555]">{feat.desc}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
