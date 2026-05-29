function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#050816] via-[#0b1026] to-[#1a0525]"></div>

      <div className="absolute top-20 right-20 w-72 h-72 bg-cyan-500 opacity-20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-pink-500 opacity-20 blur-[120px] rounded-full"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">

        {/* Badge */}
        <div className="inline-block px-5 py-2 rounded-full border border-cyan-400/40 bg-cyan-500/10 text-cyan-300 text-sm mb-8">
          🚀 Platform Tukar Keahlian Modern
        </div>

        {/* Heading */}
        <h2 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
          Temukan Partner <br />
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            SkillSwap
          </span>{" "}
          Disini
        </h2>

        {/* Subtitle */}
        <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mb-10">
          Belajar tanpa uang, tukar keahlian dengan komunitas modern.
          Ajarkan skill yang kamu punya, pelajari skill yang kamu butuhkan.
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row justify-center gap-4 mb-14">
          <button className="bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-4 rounded-xl font-semibold shadow-lg hover:scale-105 transition">
            🚀 Cari Skill
          </button>

          <button className="border border-white/20 text-white px-8 py-4 rounded-xl backdrop-blur-md hover:bg-white/10 transition">
            Learn More
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-3xl font-bold text-cyan-400">10K+</h3>
            <p className="text-gray-400">Users</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-cyan-400">500+</h3>
            <p className="text-gray-400">Skills</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-cyan-400">98%</h3>
            <p className="text-gray-400">Match Success</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-cyan-400">4.9⭐</h3>
            <p className="text-gray-400">Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;