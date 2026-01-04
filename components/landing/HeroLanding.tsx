"use client";

export default function HeroLanding() {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden">

      {/* Background */}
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
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight max-w-4xl">
          Authentic stock photos <br />
          that make a statement
        </h1>

        <p className="mt-6 text-lg text-white/70 max-w-xl">
          Discover premium, royalty-free images from independent photographers worldwide.
        </p>

        {/* Search */}
        <div className="mt-10 max-w-3xl">
          <input
            placeholder="Search for photos, moods, or stories"
            className="w-full rounded-full px-6 py-4 text-lg text-black outline-none shadow-2xl"
          />
        </div>

        {/* CTA */}
        <div className="mt-8 flex gap-4">
          <button className="rounded-full bg-white text-black px-8 py-3 font-semibold hover:bg-white/90">
            Explore Photos
          </button>
          <button className="rounded-full border border-white/30 px-8 py-3 hover:bg-white/10">
            Become a Contributor
          </button>
        </div>
      </div>
    </section>
  );
}
