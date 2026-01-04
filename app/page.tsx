import Link from "next/link";

export default function HomePage() {
  return (
    <main className="bg-black text-white overflow-hidden">

      {/* HERO */}
      <section className="relative h-[90vh] flex items-center justify-center px-6">

        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1542038784456-1ea8e935640e)",
          }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90" />

        {/* Content */}
        <div className="relative z-10 max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Discover & sell photography
            <br />
            that tells real stories
          </h1>

          <p className="mt-6 text-lg text-white/70 max-w-2xl mx-auto">
            A premium marketplace for authentic images from a global creative
            community.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/explore"
              className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition"
            >
              Explore Photos
            </Link>

            <Link
              href="/auth/login"
              className="px-8 py-4 border border-white/30 rounded-full hover:bg-white/10 transition"
            >
              Become a Photographer
            </Link>
          </div>
        </div>
      </section>

      {/* TRENDING */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-semibold mb-4">
          Trending visuals
        </h2>

        <p className="text-white/60 mb-10 max-w-xl">
          Hand-picked images that resonate with modern brands and creators.
        </p>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
          {[
            "https://images.unsplash.com/photo-1517841905240-472988babdf9",
            "https://images.unsplash.com/photo-1520975922323-3b4f3a6c97d8",
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
            "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
            "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
            "https://images.unsplash.com/photo-1519681393784-d120267933ba",
            "https://images.unsplash.com/photo-1504198453319-5ce911bafcde",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
          ].map((src, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl hover:scale-[1.03] transition"
            >
              <img
                src={src}
                alt="Trending"
                className="w-full h-auto"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONTRIBUTOR CTA */}
      <section className="relative py-28 bg-gradient-to-r from-purple-900/40 via-black to-blue-900/40">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-semibold mb-4">
            Built for photographers
          </h3>

          <p className="text-white/70 max-w-xl mx-auto mb-10">
            Upload your work, add context, get approved instantly, and earn from
            every license.
          </p>

          <Link
            href="/dashboard/upload"
            className="inline-block px-10 py-4 bg-white text-black rounded-full font-semibold text-lg hover:bg-white/90 transition"
          >
            Upload your photos
          </Link>
        </div>
      </section>

    </main>
  );
}
