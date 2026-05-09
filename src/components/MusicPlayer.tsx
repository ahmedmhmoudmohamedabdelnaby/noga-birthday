"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Disc3 } from "lucide-react";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const hasInteracted = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.5; // Start with a softer volume so it's not a jump scare

    const handleInteraction = () => {
      if (hasInteracted.current || !audio) return;
      
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setIsPlaying(true);
          hasInteracted.current = true;
          // Cleanup listeners once successfully playing
          window.removeEventListener("click", handleInteraction);
          window.removeEventListener("touchstart", handleInteraction);
          window.removeEventListener("scroll", handleInteraction);
        }).catch(() => {
          // Keep listening if autoplay still blocked
        });
      }
    };

    // Try to play immediately (might work based on browser policies)
    const initialPlay = audio.play();
    if (initialPlay !== undefined) {
      initialPlay.then(() => {
        setIsPlaying(true);
        hasInteracted.current = true;
      }).catch(() => {
        // If it fails, wait for user to click or scroll
        window.addEventListener("click", handleInteraction);
        window.addEventListener("touchstart", handleInteraction);
        window.addEventListener("scroll", handleInteraction);
      });
    }

    return () => {
      window.removeEventListener("click", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
      window.removeEventListener("scroll", handleInteraction);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
    hasInteracted.current = true;
  };

  return (
    <section className="py-32 px-4 min-h-screen flex items-center justify-center relative">
      <audio ref={audioRef} src="/audio/get-you.mp3" loop />
      
      <div className="max-w-md w-full glass rounded-sm p-12 text-center relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-gold/5 to-transparent opacity-0 transition-opacity duration-1000 group-hover:opacity-100" />
        
        <h2 className="font-playfair text-3xl text-[#5a3a41] mb-2 relative z-10">Our Song</h2>
        <p className="font-poppins text-xs text-rose-gold/60 tracking-[0.3em] uppercase mb-16 relative z-10">A cinematic symphony</p>

        <div className="relative w-56 h-56 mx-auto mb-16 flex items-center justify-center z-10">
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className={`w-56 h-56 rounded-full border border-[#5a3a41]/5 shadow-[0_0_60px_rgba(183,110,121,0.1)] flex items-center justify-center transition-colors duration-1000 ${isPlaying ? 'bg-white/80' : 'bg-white/40'}`}
          >
            <Disc3 size={200} className="text-[#5a3a41]/10" strokeWidth={0.5} />
            <div className="absolute w-12 h-12 rounded-full glass flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-rose-gold/50" />
            </div>
          </motion.div>
        </div>

        <button
          onClick={togglePlay}
          className="relative z-10 w-16 h-16 rounded-full glass flex items-center justify-center mx-auto hover:bg-white/10 transition-colors"
        >
          {isPlaying ? <Pause className="text-[#5a3a41]" strokeWidth={1} /> : <Play className="text-[#5a3a41] ml-1" strokeWidth={1} />}
        </button>

        {/* Ambient Equalizer */}
        <div className="mt-12 flex justify-center gap-1.5 h-8 items-end relative z-10 opacity-50">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ height: isPlaying ? ["20%", "100%", "30%"] : "10%" }}
              transition={{ duration: isPlaying ? 1 + Math.random() : 1, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 bg-gradient-to-t from-rose-gold/20 to-rose-gold/80 rounded-t-sm"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
