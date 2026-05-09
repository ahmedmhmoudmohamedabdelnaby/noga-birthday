"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

const messages = [
  "You have my heart completely.",
  "Your smile is my favorite thing.",
  "I love you more than words can say.",
  "You are my greatest adventure.",
  "Every moment with you is a gift.",
  "Being with you feels like home.",
  "You make my world brighter every day.",
  "My favorite place is next to you.",
  "You are the best part of my life.",
  "I fall for you more every single day.",
  "Your love makes everything better.",
  "You are my happy place.",
  "Life is more beautiful with you in it.",
  "I never get tired of loving you.",
  "You mean everything to me."
];

export default function MiniGame() {
  const [hearts, setHearts] = useState<{ id: number, x: number }[]>([]);
  const [activeMessage, setActiveMessage] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Generate floating hearts periodically
    const interval = setInterval(() => {
      const newId = Date.now();

      setHearts(prev => {
        // Keep maximum 8 hearts on screen at once
        if (prev.length >= 25) return prev;
        return [...prev, { id: newId, x: Math.random() * 80 + 10 }];
      });

      // Auto-remove the heart after its 15s animation finishes
      // so new hearts can spawn forever
      setTimeout(() => {
        setHearts(current => current.filter(h => h.id !== newId));
      }, 15000);

    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const popHeart = (id: number) => {
    setHearts(prev => prev.filter(h => h.id !== id));
    setActiveMessage(messages[Math.floor(Math.random() * messages.length)]);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setActiveMessage(null);
    }, 6000);
  };

  return (
    <section className="py-32 px-4 min-h-[60vh] relative flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-transparent z-0" />

      <div className="text-center z-10 pointer-events-none mb-12">
        <h2 className="font-playfair text-3xl md:text-4xl text-[#5a3a41] mb-4">Catch a Feeling</h2>
        <p className="font-poppins text-xs text-rose-gold/60 tracking-widest uppercase">Tap the floating hearts</p>
      </div>

      <AnimatePresence>
        {activeMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, filter: "blur(5px)" }}
            className="absolute z-20 glass px-8 py-4 rounded-sm text-center top-[65%] -translate-y-1/2 w-[90%] max-w-sm"
          >
            <p className="font-playfair text-xl text-rose-gold">{activeMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 pointer-events-none z-10">
        <AnimatePresence>
          {hearts.map((heart) => (
            <motion.div
              key={heart.id}
              initial={{ top: "110%", left: `${heart.x}%`, opacity: 0, scale: 0.5 }}
              animate={{ top: "-10%", opacity: 0.6, scale: 1 }}
              exit={{ scale: 2, opacity: 0, filter: "blur(10px)", transition: { duration: 0.5, ease: "easeOut" } }}
              transition={{ duration: 15, ease: "linear" }}
              className="absolute pointer-events-auto cursor-pointer text-[#b76e79] hover:text-[#5a3a41] transition-colors p-4"
              onClick={() => popHeart(heart.id)}
            >
              <Heart fill="currentColor" strokeWidth={0} size={32} className="drop-shadow-[0_0_15px_rgba(255,182,193,0.6)]" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
