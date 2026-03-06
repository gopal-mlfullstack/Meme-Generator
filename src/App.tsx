import { motion } from "framer-motion";
import { Search, Flame, Sparkles, Users, Trophy } from "lucide-react";
import Carousel from "./components/Carousel";
function App() {
  return (
    <>
      {/* Navbar - Fixed top, glassmorphic */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
          >
            MemeVortex
          </motion.div>

          {/* Center Search */}
          <div className="hidden md:flex flex-1 max-w-xl mx-12">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search memes, templates, creators..."
                className="w-full bg-white/5 border border-white/20 rounded-full py-3 px-5 pl-12 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition"
              />
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60"
                size={20}
              />
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="text-white/80 hover:text-purple-300 transition-colors"
            >
              <Flame size={24} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="text-white/80 hover:text-pink-400 transition-colors"
            >
              <Sparkles size={24} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="text-white/80 hover:text-violet-400 transition-colors"
            >
              <Users size={24} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="text-white/80 hover:text-yellow-400 transition-colors"
            >
              <Trophy size={24} />
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent"
        >
          Create Memes That Slap🔥
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-10"
        >
          Unleash your dankest ideas. Trending templates, daily challenges, and
          instant downloads.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-5 px-12 rounded-full text-xl shadow-2xl shadow-purple-500/30 transition"
        >
          Start Creating Now
        </motion.button>
      </section>

      {/* Carousels */}
      <Carousel title="Trending 🔥" />
      <Carousel title="New Uploads ✨" />
      <Carousel title="Community Picks 👥" />
    </>
  );
}

export default App;
