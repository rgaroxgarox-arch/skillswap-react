function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-10">
      <div className="max-w-7xl mx-auto px-4 text-center">

        <h3 className="text-3xl font-bold text-white mb-3">
          Skill<span className="text-cyan-400">Swap</span>
        </h3>

        <p className="text-gray-400 mb-6">
          Platform modern untuk tukar keahlian tanpa uang.
        </p>

        <div className="flex justify-center gap-6 mb-6 text-gray-300">
          <a href="#" className="hover:text-cyan-400 transition">
            About
          </a>
          <a href="#" className="hover:text-cyan-400 transition">
            Contact
          </a>
          <a href="#" className="hover:text-cyan-400 transition">
            Forum
          </a>
        </div>

        <p className="text-gray-500 text-sm">
          © 2026 SkillSwap. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;