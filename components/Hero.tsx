"use client";

export default function Hero() {
  return (
    <section className="relative h-[85vh] w-full overflow-hidden">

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
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight max-w-3xl">
          Authentic stock photos <br /> that make a statement
        </h1>

        <p className="mt-4 text-white/70 max-w-xl text-lg">
          Premium royalty-free images from independent photographers worldwide.
        </p>

        {/* Search */}
        <div className="mt-8 max-w-3xl">
          <input
            placeholder="Search for photos"
            className="w-full rounded-full px-6 py-4 text-lg text-black outline-none shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
