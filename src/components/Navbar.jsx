function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-white">
          Skill<span className="text-cyan-400">Swap</span>
        </h1>

        {/* Menu */}
        <ul className="hidden md:flex gap-10 text-white font-medium">
          <li>
            <a href="#" className="hover:text-cyan-400 transition duration-300">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-cyan-400 transition duration-300">
              Skills
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-cyan-400 transition duration-300">
              Forum
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-cyan-400 transition duration-300">
              Contact
            </a>
          </li>
        </ul>

        {/* CTA */}
        <button className="bg-cyan-500 hover:bg-cyan-400 text-black px-5 py-2 rounded-xl font-semibold shadow-lg hover:scale-105 transition">
          Join Now
        </button>
      </div>
    </nav>
  );
}

export default Navbar;