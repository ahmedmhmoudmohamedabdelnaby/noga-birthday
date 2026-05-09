"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-32 px-4 min-h-screen flex flex-col items-center justify-center relative">
      <div className="text-center mb-24 z-10">
        <h2 className="font-playfair text-4xl md:text-5xl text-[#5a3a41] mb-6">A Secret Note</h2>
        <div className="w-[1px] h-16 bg-rose-gold/30 mx-auto" />
      </div>

      <div className="relative w-full max-w-2xl h-[400px] flex justify-center items-center perspective-[1000px] z-10 cursor-pointer group" onClick={() => setIsOpen(!isOpen)}>
        {/* Envelope base */}
        <motion.div 
          className="relative w-[300px] md:w-[400px] h-[200px] md:h-[250px] bg-white/60 backdrop-blur-md rounded-sm border border-[#5a3a41]/10 shadow-[0_10px_40px_rgba(183,110,121,0.15)] transition-colors group-hover:bg-white/80"
          animate={isOpen ? { y: 50, opacity: 0 } : { y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          {/* Envelope Flap */}
          <motion.div 
            className="absolute top-0 left-0 w-full h-[100px] md:h-[125px] origin-top border-b border-r border-[#5a3a41]/10 bg-white/80 backdrop-blur-md z-20"
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-poppins text-[#5a3a41]/50 tracking-[0.4em] text-xs uppercase group-hover:text-rose-gold transition-colors z-10">Open Me</p>
          </div>
        </motion.div>

        {/* Letter */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ y: 50, opacity: 0, scale: 0.9, rotateX: 10 }}
              animate={{ y: -20, opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ y: 50, opacity: 0, scale: 0.9, rotateX: 10 }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-full max-w-lg p-10 md:p-16 bg-white/95 backdrop-blur-xl rounded-sm text-center shadow-[0_20px_60px_rgba(183,110,121,0.2)] border border-[#5a3a41]/5 z-30"
            >
              <p className="font-great-vibes text-4xl md:text-5xl text-rose-gold mb-8 leading-relaxed">
                My Dearest,
              </p>
              <motion.div 
                initial={{ opacity: 0, filter: "blur(5px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 3, delay: 1 }}
                className="font-playfair text-sm md:text-base text-[#5a3a41]/80 leading-loose"
              >
                Every day with you feels like a dream I never want to wake up from. 
                You are my calm in every universe, my absolute favorite place to be. 
                I promise to choose you, today, tomorrow, and forever.
              </motion.div>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 3, delay: 3.5 }}
                className="mt-10 font-great-vibes text-3xl text-rose-gold/80"
              >
                Yours always.
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
