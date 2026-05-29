function CategorySection({
  categories,
  selectedCategory,
  setSelectedCategory,
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-wrap justify-center gap-6">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-10 py-5 rounded-2xl border font-semibold transition
              ${
                selectedCategory === category
                  ? "bg-cyan-500 text-black border-cyan-400 shadow-lg shadow-cyan-500/30"
                  : "bg-white/5 text-white border-white/10 hover:border-cyan-400 hover:text-cyan-300"
              }`}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}

export default CategorySection;