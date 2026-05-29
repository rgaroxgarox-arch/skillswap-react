function ProfileModal({ user, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 px-4">

      {/* Modal Box */}
      <div className="bg-[#0b1026] border border-white/10 rounded-2xl shadow-2xl max-w-lg w-full p-8 relative animate-fadeIn">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-2xl hover:text-red-400 transition"
        >
          ✕
        </button>

        {/* Avatar */}
        <div className="w-20 h-20 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center text-3xl font-bold text-black mx-auto mb-6">
          {user.name.charAt(0)}
        </div>

        {/* Name */}
        <h2 className="text-3xl font-bold text-white text-center mb-2">
          {user.name}
        </h2>

        {/* Level Badge */}
        <div className="text-center mb-6">
          {user.level === "Expert" ? (
            <span className="bg-green-500/20 text-green-300 px-4 py-1 rounded-full text-sm">
              Expert
            </span>
          ) : (
            <span className="bg-yellow-500/20 text-yellow-300 px-4 py-1 rounded-full text-sm">
              Beginner
            </span>
          )}
        </div>

        {/* User Details */}
        <div className="space-y-3 text-gray-300">
          <p>
            <span className="text-cyan-400 font-semibold">Offer:</span>{" "}
            {user.offeredSkill}
          </p>

          <p>
            <span className="text-purple-400 font-semibold">Wants:</span>{" "}
            {user.wantedSkill}
          </p>

          <p>
            <span className="text-yellow-400 font-semibold">Rating:</span>{" "}
            ⭐ {user.rating}
          </p>

          <p>
            <span className="text-cyan-400 font-semibold">Email:</span>{" "}
            {user.email}
          </p>

          <p>
            <span className="text-cyan-400 font-semibold">Phone:</span>{" "}
            {user.phone}
          </p>

          <p>
            <span className="text-cyan-400 font-semibold">Website:</span>{" "}
            {user.website}
          </p>

          <p>
            <span className="text-cyan-400 font-semibold">Company:</span>{" "}
            {user.company?.name}
          </p>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full mt-8 bg-cyan-500 hover:bg-cyan-400 text-black py-3 rounded-xl font-semibold shadow-lg transition"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default ProfileModal;