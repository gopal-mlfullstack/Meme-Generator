import { useState } from "react";
import { X, Search, Flame, Sparkles, Users, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import Carousel from "./components/Carousel";

function App() {
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [selectedMemeUrl, setSelectedMemeUrl] = useState<string | null>(null);
  const [topText, setTopText] = useState("");
  const [bottomText, setBottomText] = useState("");
  const [fileName, setFileName] = useState("my-meme");

  // Callback when user clicks a meme in carousel
  const handleMemeSelect = (url: string) => {
    setSelectedMemeUrl(url);
    setIsEditorOpen(true);
  };

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
          >
            MemeVortex
          </motion.div>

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

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent"
        >
          Create Memes That Slap 🔥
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
          onClick={() => {
            setSelectedMemeUrl("https://i.imgflip.com/1g8my4.jpg");
            setIsEditorOpen(true);
          }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-5 px-12 rounded-full text-xl shadow-2xl shadow-purple-500/30 transition"
        >
          Start Creating Now
        </motion.button>
      </section>

      {/* Carousels - now clickable! */}
      <Carousel title="Trending 🔥" onMemeSelect={handleMemeSelect} />
      <Carousel title="New Uploads ✨" onMemeSelect={handleMemeSelect} />
      <Carousel title="Community Picks 👥" onMemeSelect={handleMemeSelect} />

      {/* Editor Modal */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-gradient-to-br from-gray-900 to-black border border-purple-500/40 rounded-2xl shadow-2xl max-w-5xl w-full max-h-[92vh] overflow-y-auto"
          >
            <button
              onClick={() => {
                setIsEditorOpen(false);
                setTopText("");
                setBottomText("");
                setFileName("my-meme");
              }}
              className="absolute top-4 right-4 text-white/70 hover:text-white bg-black/50 rounded-full p-2 transition hover:bg-black/70 z-50"
            >
              <X size={28} />
            </button>

            <div className="p-6 md:p-10">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                Create Your Dank Meme
              </h2>

              {/* Preview */}
              <div className="relative mx-auto max-w-3xl mb-10 rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-black/40">
                {selectedMemeUrl ? (
                  <img
                    src={selectedMemeUrl}
                    alt="Meme template"
                    crossOrigin="anonymous"
                    className="w-full h-auto object-contain"
                  />
                ) : (
                  <div className="h-96 bg-gray-800 flex items-center justify-center text-white/50">
                    Loading meme...
                  </div>
                )}

                {/* Top Text */}
                <div className="absolute top-2 left-0 right-0 text-center px-8 pointer-events-none z-30">
                  <h3
                    className={`
                      font-impact uppercase text-white tracking-tight leading-tight
                      drop-shadow-[0_4px_8px_rgba(0,0,0,0.95)] drop-shadow-[0_8px_16px_rgba(0,0,0,0.85)]
                      [-webkit-text-stroke:4px_black] [-webkit-text-fill-color:white]
                      text-stroke-[4px_black]
                    `}
                    style={{
                      fontSize: `${Math.max(3, 10 - topText.length * 0.35)}rem`,
                      lineHeight: "1",
                      textShadow:
                        "4px 4px 0 #000, -4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000, 0 0 10px rgba(255,255,255,0.4)",
                    }}
                  >
                    {topText || "TOP TEXT"}
                  </h3>
                </div>

                {/* Bottom Text */}
                <div className="absolute bottom-2 left-0 right-0 text-center px-8 pointer-events-none z-30">
                  <h3
                    className={`
                      font-impact uppercase text-white tracking-tight leading-tight
                      drop-shadow-[0_4px_8px_rgba(0,0,0,0.95)] drop-shadow-[0_8px_16px_rgba(0,0,0,0.85)]
                      [-webkit-text-stroke:4px_black] [-webkit-text-fill-color:white]
                      text-stroke-[4px_black]
                    `}
                    style={{
                      fontSize: `${Math.max(3, 10 - bottomText.length * 0.35)}rem`,
                      lineHeight: "1",
                      textShadow:
                        "4px 4px 0 #000, -4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000, 0 0 10px rgba(255,255,255,0.4)",
                    }}
                  >
                    {bottomText || "BOTTOM TEXT"}
                  </h3>
                </div>
              </div>

              {/* Inputs */}
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="TOP TEXT (classic)"
                    value={topText}
                    onChange={(e) => setTopText(e.target.value.toUpperCase())}
                    className="bg-white/10 border border-white/20 rounded-lg px-5 py-4 text-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                  />
                  <input
                    type="text"
                    placeholder="BOTTOM TEXT (classic)"
                    value={bottomText}
                    onChange={(e) =>
                      setBottomText(e.target.value.toUpperCase())
                    }
                    className="bg-white/10 border border-white/20 rounded-lg px-5 py-4 text-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-lg mb-2">
                    Filename (optional)
                  </label>
                  <input
                    type="text"
                    value={fileName}
                    onChange={(e) =>
                      setFileName(e.target.value.trim() || "my-meme")
                    }
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-5 py-4 text-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                  />
                </div>
              </div>

              {/* Download */}
              <button
                onClick={async () => {
                  if (!selectedMemeUrl) return;

                  try {
                    const img = new Image();
                    img.crossOrigin = "anonymous";
                    img.src = selectedMemeUrl;

                    await new Promise<void>((resolve, reject) => {
                      img.onload = () => resolve();
                      img.onerror = () =>
                        reject(new Error("Image load failed"));
                    });

                    const canvas = document.createElement("canvas");
                    canvas.width = img.naturalWidth;
                    canvas.height = img.naturalHeight;
                    const ctx = canvas.getContext("2d");

                    if (!ctx) throw new Error("Canvas context not available");

                    ctx.drawImage(img, 0, 0);

                    const maxFontSize = Math.floor(canvas.width / 8);
                    const lineWidth = Math.max(6, maxFontSize / 14);
                    const padding = maxFontSize * 0.5;

                    ctx.textAlign = "center";
                    ctx.lineJoin = "round";
                    ctx.lineWidth = lineWidth;
                    ctx.strokeStyle = "#000000";
                    ctx.fillStyle = "#ffffff";

                    let fontSizeTop = Math.max(
                      50,
                      maxFontSize - topText.length * 10,
                    );
                    ctx.font = `900 ${fontSizeTop}px Impact, Arial Black, sans-serif`;
                    if (topText) {
                      ctx.strokeText(
                        topText,
                        canvas.width / 2,
                        padding + fontSizeTop / 3,
                      );
                      ctx.fillText(
                        topText,
                        canvas.width / 2,
                        padding + fontSizeTop / 3,
                      );
                    }

                    let fontSizeBottom = Math.max(
                      50,
                      maxFontSize - bottomText.length * 10,
                    );
                    ctx.font = `900 ${fontSizeBottom}px Impact, Arial Black, sans-serif`;
                    if (bottomText) {
                      ctx.strokeText(
                        bottomText,
                        canvas.width / 2,
                        canvas.height - padding,
                      );
                      ctx.fillText(
                        bottomText,
                        canvas.width / 2,
                        canvas.height - padding,
                      );
                    }

                    const safeName =
                      fileName.replace(/[^a-z0-9]/gi, "_").toLowerCase() ||
                      `memevortex-${Date.now()}`;
                    const link = document.createElement("a");
                    link.download = `${safeName}.png`;
                    link.href = canvas.toDataURL("image/png");
                    link.click();
                    link.remove();
                  } catch (err) {
                    console.error("Download failed:", err);
                    alert("Download failed – check console (F12).");
                  }
                }}
                disabled={!selectedMemeUrl}
                className="mt-10 w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-bold py-6 px-10 rounded-xl text-2xl transition transform hover:scale-105 shadow-2xl disabled:opacity-50"
              >
                Download Your Meme
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}

export default App;
