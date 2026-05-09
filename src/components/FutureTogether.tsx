"use client";

import { motion } from "framer-motion";

export default function FutureTogether() {
  return (
    <section className="py-32 px-4 min-h-screen relative flex items-center justify-center">
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        {/* Constellation SVG Path Drawing */}
        <svg width="100%" height="100%" className="absolute inset-0 opacity-20 pointer-events-none">
          <motion.path
            d="M 10%,80% Q 30%,50% 50%,20% T 90%,40%"
            fill="transparent"
            stroke="url(#rose-gold-grad)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "-200px" }}
            transition={{ duration: 6, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="rose-gold-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#b76e79" stopOpacity="0" />
              <stop offset="50%" stopColor="#b76e79" />
              <stop offset="100%" stopColor="#5a3a41" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="z-10 text-center max-w-3xl">
        <h2 className="font-playfair text-4xl md:text-5xl text-[#5a3a41] mb-20">Our Next Chapter</h2>
        
        <div className="space-y-20">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 2 }}
          >
            <h3 className="font-poppins text-xs text-rose-gold/60 tracking-[0.4em] uppercase mb-6">Dreams to chase</h3>
            <p className="font-playfair text-3xl text-[#5a3a41]/80 leading-snug">Exploring every corner of the world together, hand in hand.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 2, delay: 0.5 }}
          >
            <h3 className="font-poppins text-xs text-rose-gold/60 tracking-[0.4em] uppercase mb-6">A life to build</h3>
            <p className="font-playfair text-3xl text-[#5a3a41]/80 leading-snug">Creating a home filled with endless laughter, warmth, and love.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
