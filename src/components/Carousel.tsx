import { useEffect, useState, useRef } from "react";
import { motion, useAnimationControls } from "framer-motion";
import axios from "axios";

interface Meme {
  id: string;
  name: string;
  url: string;
  width: number;
  height: number;
}

export default function Carousel({
  title,
  onMemeSelect,
}: {
  title: string;
  onMemeSelect?: (url: string) => void;
}) {
  // ... rest of your code ...
  const [memes, setMemes] = useState<Meme[]>([]);
  const [loading, setLoading] = useState(true);
  const controls = useAnimationControls();
  const isHovered = useRef(false);
  const isDragging = useRef(false);

  // Fetch memes
  useEffect(() => {
    const fetchMemes = async () => {
      try {
        const res = await axios.get("https://api.imgflip.com/get_memes");
        if (res.data.success) {
          setMemes(res.data.data.memes.slice(0, 20));
        }
      } catch (err) {
        console.error("API error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMemes();
  }, []);

  // Auto scroll
  const startAutoScroll = () => {
    controls.start({
      x: "-100%",
      transition: {
        duration: 50,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",
      },
    });
  };

  // Drag & hover logic
  const handleDragStart = () => {
    isDragging.current = true;
    controls.stop();
  };

  const handleDragEnd = () => {
    isDragging.current = false;
    if (!isHovered.current) startAutoScroll();
  };

  const handleMouseEnter = () => {
    isHovered.current = true;
    controls.stop();
  };

  const handleMouseLeave = () => {
    isHovered.current = false;
    if (!isDragging.current) startAutoScroll();
  };

  useEffect(() => {
    if (memes.length > 0) startAutoScroll();
  }, [memes]);

  const duplicated = [...memes, ...memes];

  if (loading) {
    return (
      <div className="text-center py-16 text-xl text-white">
        Loading {title}...
      </div>
    );
  }

  return (
    <section className="py-12 px-4 md:px-8 bg-gradient-to-b from-transparent to-black/40">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
        {title}
      </h2>

      <div
        className="overflow-hidden relative"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          className="flex gap-4 md:gap-6"
          drag="x"
          dragConstraints={{ left: -Infinity, right: Infinity }}
          dragElastic={0.15}
          animate={controls}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          {duplicated.map((meme, idx) => {
            const rank = (idx % memes.length) + 1;
            return (
              <motion.div
                key={`${meme.id}-${idx}`}
                className="relative min-w-[180px] sm:min-w-[220px] md:min-w-[280px] lg:min-w-[320px] rounded-xl overflow-hidden shadow-2xl cursor-grab active:cursor-grabbing group isolate"
                whileHover={{
                  scale: 1.08,
                  y: -12,
                  boxShadow: "0 25px 50px -12px rgba(139, 92, 246, 0.5)",
                }}
                transition={{ duration: 0.3 }}
                onClick={() => onMemeSelect && onMemeSelect(meme.url)}
              >
                {/* Image – base layer */}
                <img
                  src={meme.url}
                  alt={meme.name}
                  className="w-full h-[280px] sm:h-[340px] md:h-[420px] object-cover brightness-90 group-hover:brightness-110 transition z-0"
                  loading="lazy"
                />

                {/* Rank badge – top layer */}
                <div className="absolute bottom-4 left-4 z-30 bg-black/80 backdrop-blur-md text-white font-black text-3xl md:text-5xl px-5 py-2.5 rounded-full border-2 border-purple-400/60 shadow-[0_0_15px_rgba(168,85,247,0.6)]">
                  {rank}
                </div>

                {/* Title overlay – clear visible text */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-5 pt-16 z-20">
                  <p className="text-white font-bold text-lg md:text-xl drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] line-clamp-2">
                    {meme.name}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
