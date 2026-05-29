function SearchFilter({
  search,
  setSearch,
  category,
  setCategory,
  categories,
}) {
  return (
    <section className="relative -mt-20 z-20 px-4">
      <div className="max-w-6xl mx-auto">

        <form className="bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl p-6 grid md:grid-cols-3 gap-4">

          {/* Search */}
          <input
            type="text"
            placeholder="Cari skill atau nama..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-black/30 text-white border border-white/10 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-400"
          />

          {/* Category */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-black/30 text-white border border-white/10 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            {categories.map((cat, index) => (
              <option
                key={index}
                className="bg-[#0b1026] text-white"
              >
                {cat}
              </option>
            ))}
          </select>

          {/* Button */}
          <button
            type="button"
            className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold rounded-xl p-4 shadow-lg hover:scale-105 transition"
          >
            🔍 Filter Skill
          </button>
        </form>
      </div>
    </section>
  );
}

export default SearchFilter;