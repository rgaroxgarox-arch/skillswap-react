function ForumSection() {
  const forums = [
    {
      id: 1,
      title: "Belajar Photoshop dari Nol",
      description: "Siapa yang mau tukar skill desain dengan memasak?",
      comments: 12,
    },
    {
      id: 2,
      title: "Cari Partner Belajar Bahasa Inggris",
      description: "Saya bisa ngajarin coding dasar, ingin belajar speaking.",
      comments: 8,
    },
    {
      id: 3,
      title: "Tukar Skill Musik dengan Photography",
      description: "Saya bisa gitar, ingin belajar editing foto.",
      comments: 15,
    },
  ];

  return (
    <section className="py-20 px-4 bg-[#0b1026]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-white mb-12">
          Forum Diskusi
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {forums.map((forum) => (
            <article
              key={forum.id}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-lg hover:-translate-y-2 hover:border-cyan-400 transition"
            >
              <h3 className="text-xl font-bold text-white mb-3">
                {forum.title}
              </h3>

              <p className="text-gray-300 mb-4">
                {forum.description}
              </p>

              <p className="text-cyan-400 font-medium">
                💬 {forum.comments} komentar
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ForumSection;