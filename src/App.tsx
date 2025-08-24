export default function App() {
  const trendingRoles = [
    {
      title: "AI/ML Engineer",
      desc: "Build intelligent models powering automation, predictions, and personalization.",
    },
    {
      title: "Data Scientist",
      desc: "Analyze and visualize data to uncover hidden insights and trends.",
    },
    {
      title: "Full-Stack Developer",
      desc: "Design and build scalable web and mobile applications end-to-end.",
    },
    {
      title: "Cybersecurity Specialist",
      desc: "Protect digital assets and networks from cyber threats.",
    },
    {
      title: "Cloud Engineer",
      desc: "Architect and manage scalable cloud infrastructure on AWS, Azure, or GCP.",
    },
    {
      title: "DevOps Engineer",
      desc: "Automate deployment pipelines and improve system reliability.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0f1c] via-[#141a3a] to-black text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-black/40 backdrop-blur-md fixed w-full top-0 z-50 shadow-lg">
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Career Expert AI
        </h1>
        <div className="space-x-6 hidden md:flex">
          <a href="#features" className="hover:text-blue-400 transition">Features</a>
          <a href="#roles" className="hover:text-blue-400 transition">Trending Roles</a>
          <a href="#about" className="hover:text-blue-400 transition">About</a>
          <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          <button className="px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg hover:opacity-90">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center h-screen px-6">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent drop-shadow-lg">
          Your AI-Powered Career Guide
        </h2>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-8">
          Discover career paths, get personalized recommendations, and unlock your true potential with AI-driven insights.
        </p>
        <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-lg font-semibold shadow-lg hover:scale-105 transition">
          Explore Now
        </button>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 md:px-16">
        <h3 className="text-4xl font-bold text-center mb-16">Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { 
              title: "Personalized Guidance", 
              desc: "Tailored career advice based on your skills and interests.", 
              img: "https://img.icons8.com/color/96/000000/artificial-intelligence.png"
            },
            { 
              title: "AI Resume Builder", 
              desc: "Generate professional resumes with AI in seconds.", 
              img: "https://img.icons8.com/color/96/000000/resume.png"
            },
            { 
              title: "Job Matchmaking", 
              desc: "Find the best opportunities with AI-driven recommendations.", 
              img: "https://img.icons8.com/color/96/000000/handshake.png"
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md p-8 rounded-2xl shadow-xl hover:scale-105 hover:shadow-2xl transition text-center"
            >
              <img src={feature.img} alt={feature.title} className="mx-auto mb-6 w-20 h-20" />
              <h4 className="text-2xl font-semibold mb-4">{feature.title}</h4>
              <p className="text-gray-300">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Top Trending Roles Section */}
      <section id="roles" className="py-24 px-6 md:px-16 bg-gradient-to-r from-gray-900 via-black to-gray-900">
        <h3 className="text-4xl font-bold text-center mb-16">🔥 Top Trending Tech Roles in India</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-10">
          {trendingRoles.map((role, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-900/40 to-blue-900/20 p-8 rounded-2xl shadow-xl border border-gray-700 hover:scale-105 hover:shadow-2xl transition"
            >
              <h4 className="text-2xl font-semibold text-blue-300 mb-4">{role.title}</h4>
              <p className="text-gray-300">{role.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 md:px-16 bg-gradient-to-r from-blue-950 via-purple-950 to-black">
        <h3 className="text-4xl font-bold text-center mb-10">About Us</h3>
        <p className="max-w-3xl mx-auto text-center text-gray-300 text-lg">
          Career Expert AI is your trusted partner in navigating the future of work. 
          We use artificial intelligence to empower students and professionals with insights, 
          tools, and resources for success.
        </p>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-8 px-6 text-center bg-black/70 backdrop-blur-lg">
        <p className="text-gray-400">&copy; {new Date().getFullYear()} Career Expert AI. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
