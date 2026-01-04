const categories = [
  "Vision",
  "Tranquility",
  "Business",
  "Nature",
  "Future",
  "Technology",
  "Portrait",
  "Travel",
  "Architecture",
];

export default function Categories() {
  return (
    <div className="relative z-20 -mt-10 px-6">
      <div className="flex gap-3 overflow-x-auto pb-4">
        {categories.map((cat) => (
          <span
            key={cat}
            className="whitespace-nowrap rounded-full bg-white/10 backdrop-blur px-5 py-2 text-sm hover:bg-white/20 cursor-pointer transition"
          >
            {cat}
          </span>
        ))}
      </div>
    </div>
  );
}
