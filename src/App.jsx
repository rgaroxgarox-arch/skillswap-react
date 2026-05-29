import { useEffect, useState } from "react";
import axios from "axios";
import ProfileModal from "./components/ProfileModal";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchFilter from "./components/SearchFilter";
import SkillCard from "./components/SkillCard";
import CategorySection from "./components/CategorySection";
import ForumSection from "./components/ForumSection";
import Footer from "./components/Footer";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null); 


  const skillCategories = [
    "Design",
    "Programming",
    "Cooking",
    "Music",
    "Language",
    "Photography",
  ];

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 2000));
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );

      console.log(res.data);

        const generatedUsers = res.data.map((user, index) => ({
          ...user,
          offeredSkill: skillCategories[index % skillCategories.length],
          wantedSkill:
            skillCategories[(index + 2) % skillCategories.length],
          rating: (Math.random() * 2 + 3).toFixed(1),
          level: Math.random() > 0.5 ? "Expert" : "Beginner",
        }));

        setUsers(generatedUsers);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.offeredSkill.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || user.offeredSkill === category;

    return matchesSearch && matchesCategory;
  });



  return (
    <>
      <header>
        <Navbar />
      </header>

      <main>
        <Hero />

        <SearchFilter
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          categories={["All", ...skillCategories]}
        />

        <CategorySection
             categories={["All", ...skillCategories]}
             selectedCategory={category}
             setSelectedCategory={setCategory}
        />

       <section className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-4xl font-bold mb-10 text-center text-white">
            Explore Skill Swappers
          </h2>

          {loading ? (
            <p className="text-center text-xl font-semibold text-cyan-400">
               Loading SkillSwap Data...
            </p>
          ) : filteredUsers.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredUsers.map((user) => (
                <SkillCard 
                key={user.id} 
                user={user} 
                setSelectedUser={setSelectedUser}
                />
              ))}
            </div>
          ) : (
           <p className="text-center text-red-400">
             No users found. 
           </p>
          )}
        </section>

        <ForumSection />
        {selectedUser && (
  <ProfileModal
    user={selectedUser}
    onClose={() => setSelectedUser(null)}
  />
)}
      </main>

      <footer>
        <Footer />
      </footer>
    </>
  );
}

export default App;