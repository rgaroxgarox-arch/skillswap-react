function SkillCard({ user, setSelectedUser }) {
  return (
    <article className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-2 transition duration-300">

      {/* Avatar */}
      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center text-2xl font-bold text-black mb-4">
        {user.name.charAt(0)}
      </div>

      {/* Name */}
      <h3 className="text-xl font-bold text-white mb-2">
        {user.name}
      </h3>

      {/* Skills */}
      <p className="text-gray-300 mb-2">
        <span className="text-cyan-400 font-semibold">Offer:</span>{" "}
        {user.offeredSkill}
      </p>

      <p className="text-gray-300 mb-4">
        <span className="text-purple-400 font-semibold">
          Wants:
        </span>{" "}
        {user.wantedSkill}
      </p>

      {/* Rating */}
      <div className="flex justify-between items-center mb-4">
        <p className="text-yellow-400 font-semibold">
          ⭐ {user.rating}
        </p>

        {user.level === "Expert" ? (
          <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm">
            Expert
          </span>
        ) : (
          <span className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-sm">
            Beginner
          </span>
        )}
      </div>

      {/* View Profile */}
      <button
        onClick={() => setSelectedUser(user)}
        className="w-full bg-cyan-500 hover:bg-cyan-400 text-black py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition"
      >
        View Profile
      </button>
    </article>
  );
}

export default SkillCard;