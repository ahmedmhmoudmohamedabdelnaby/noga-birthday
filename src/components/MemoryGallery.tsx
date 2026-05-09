"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const memories = [
  { id: 1, message: "The way you laugh at my terrible jokes.", aspect: "aspect-[3/4]", image: "/images/1.jpeg" },
  { id: 2, message: "Our quiet mornings together.", aspect: "aspect-square", image: "/images/2.jpeg" },
  { id: 3, message: "How you always know what I'm thinking.", aspect: "aspect-[4/5]", image: "/images/3.jpeg" },
  { id: 4, message: "Your beautiful soul.", aspect: "aspect-[4/3]", image: "/images/4.jpeg" },
  { id: 5, message: "The safe space I find in your arms.", aspect: "aspect-[3/4]", image: "/images/5.jpeg" },
  { id: 6, message: "Every single adventure with you.", aspect: "aspect-square", image: "/images/6.jpeg" },
  { id: 7, message: "The warm feeling of holding your hand.", aspect: "aspect-[4/5]", image: "/images/7.jpeg" },
  { id: 8, message: "How you make me feel like I can conquer the world.", aspect: "aspect-[5/4]", image: "/images/8.jpeg" },
  { id: 9, message: "Every late-night conversation we share.", aspect: "aspect-[3/4]", image: "/images/9.jpeg" },
];

export default function MemoryGallery() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <section className="py-32 px-4 max-w-6xl mx-auto min-h-screen">
      <div className="text-center mb-24">
        <h2 className="font-playfair text-4xl md:text-5xl text-[#5a3a41] mb-6">Fragments of Us</h2>
        <div className="w-[1px] h-16 bg-rose-gold/30 mx-auto" />
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
        {memories.map((item) => (
          <motion.div
            key={item.id}
            layoutId={`memory-${item.id}`}
            onClick={() => setSelectedId(item.id)}
            className={`relative ${item.aspect} w-full rounded-sm glass cursor-pointer overflow-hidden group flex items-center justify-center mb-6 break-inside-avoid`}
            whileHover={{ scale: 0.98 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <img src={item.image} alt="Memory" className="absolute inset-0 w-full h-full object-cover z-0" />
            <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity duration-700 group-hover:opacity-100 z-10" />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-white/80 backdrop-blur-xl px-4"
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              layoutId={`memory-${selectedId}`}
              className="relative w-full max-w-lg aspect-[3/4] glass rounded-sm p-8 flex flex-col justify-end overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {memories.find(m => m.id === selectedId)?.image && (
                <img src={memories.find(m => m.id === selectedId)?.image} alt="Memory" className="absolute inset-0 w-full h-full object-cover z-0" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent opacity-95 z-0" />
              <div className="relative z-10 text-center mb-8">
                <p className="font-playfair text-2xl md:text-3xl text-[#5a3a41] leading-relaxed">
                  "{memories.find(m => m.id === selectedId)?.message}"
                </p>
              </div>
              <button
                onClick={() => setSelectedId(null)}
                className="absolute top-6 right-6 text-[#5a3a41]/50 hover:text-rose-gold transition-colors z-20 font-poppins text-sm uppercase tracking-widest"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
