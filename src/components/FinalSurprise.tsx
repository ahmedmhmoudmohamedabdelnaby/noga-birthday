"use client";

import { motion } from "framer-motion";

export default function FinalSurprise() {
  return (
    <section className="relative min-h-[120vh] flex items-center justify-center px-4 overflow-hidden">
      {/* Intimate ending background fade out */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#fff5f8] to-[#fdf2f8] z-[-1]" />
      
      <div className="z-10 text-center flex flex-col justify-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, filter: "blur(20px)", y: 20 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, margin: "-200px" }}
          transition={{ duration: 4, ease: "easeInOut" }}
        >
          <p className="font-great-vibes text-4xl md:text-5xl text-[#b76e79]/80 mb-12">
            And when I look at the stars...
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-200px" }}
          transition={{ duration: 5, delay: 3, ease: "easeInOut" }}
          className="mt-12"
        >
          <h1 className="font-playfair text-4xl md:text-6xl lg:text-7xl text-[#5a3a41] text-glow leading-relaxed tracking-wide mb-24">
            In every universe,<br />
            I'd still choose you.
          </h1>
          
          <div className="w-[1px] h-32 bg-gradient-to-b from-[#b76e79]/30 to-transparent mx-auto mb-16" />
          
          <p className="font-poppins text-[10px] md:text-xs text-[#b76e79]/80 tracking-[0.5em] uppercase">
            Forever starts here.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
