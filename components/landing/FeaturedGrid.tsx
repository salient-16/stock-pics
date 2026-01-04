import Image from "next/image";

const demoImages = [
  "https://images.unsplash.com/photo-1517841905240-472988babdf9",
  "https://images.unsplash.com/photo-1520975922323-3b4f3a6c97d8",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1542038784456-1ea8e935640e",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzP6Tum_YEXuSpxl2DcsoN16mAKgd2EAklXw&s"
];

export default function FeaturedGrid() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-28">
      <h2 className="text-4xl font-semibold mb-4">
        Curated visuals for modern storytelling
      </h2>

      <p className="text-white/60 max-w-2xl mb-12">
        Every image is hand-picked from a global creative community.
        No clichés. No filler.
      </p>

      <div className="columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
        {demoImages.map((src, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-xl hover:scale-[1.02] transition"
          >
            <Image
              src={src}
              alt="Featured"
              width={500}
              height={700}
              unoptimized
              className="w-full h-auto"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
