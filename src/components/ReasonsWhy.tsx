"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const reasons = [
  { id: "01", title: "Your Soul", text: "You radiate a warmth that comforts everyone around you." },
  { id: "02", title: "Your Support", text: "The way you hold my hand through every storm and celebrate every victory." },
  { id: "03", title: "Your Laugh", text: "The most beautiful sound in the universe. It instantly makes my day." },
  { id: "04", title: "Your Magic", text: "How you make ordinary, quiet days feel like grand cinematic adventures." },
  { id: "05", title: "Your Kindness", text: "The endless empathy you show to the world, and especially to me." }
];

function FlipCard({ item, index }: { item: typeof reasons[0], index: number }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1.5, delay: index * 0.15, ease: "easeOut" }}
      className="w-full md:w-[320px] h-[450px] cursor-pointer group"
      style={{ perspective: 1500 }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full relative"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Front of Card */}
        <div 
          className="absolute inset-0 glass rounded-sm flex flex-col items-center justify-center p-8 overflow-hidden"
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-rose-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          <p className="font-poppins text-xs text-rose-gold/80 tracking-[0.5em] uppercase mb-6 transition-colors duration-500 group-hover:text-rose-gold relative z-10">
            Reason
          </p>
          <h3 className="font-playfair text-7xl md:text-8xl text-[#5a3a41] font-light relative z-10 text-glow">
            {item.id}
          </h3>
          <div className="absolute bottom-10 w-6 h-[1px] bg-rose-gold/40" />
        </div>

        {/* Back of Card */}
        <div 
          className="absolute inset-0 glass rounded-sm flex flex-col items-center justify-center p-10 text-center"
          style={{ 
            backfaceVisibility: "hidden", 
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)" 
          }}
        >
           <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent z-0" />
           <div className="relative z-10">
             <h4 className="font-playfair text-3xl text-[#5a3a41] mb-6 text-glow">{item.title}</h4>
             <div className="w-12 h-[1px] bg-rose-gold/50 mx-auto mb-8" />
             <p className="font-playfair text-lg text-[#5a3a41]/80 leading-relaxed font-light">
               "{item.text}"
             </p>
           </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ReasonsWhy() {
  return (
    <section className="py-32 px-4 min-h-screen flex items-center justify-center">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-24">
          <h2 className="font-playfair text-4xl md:text-5xl text-[#5a3a41] mb-6">Why I Love You</h2>
          <div className="w-[1px] h-16 bg-rose-gold/30 mx-auto" />
        </div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-10">
          {reasons.map((item, idx) => (
            <FlipCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
