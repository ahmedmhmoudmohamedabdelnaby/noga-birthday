"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

export default function Hero({ startAnimation }: { startAnimation: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!containerRef.current || !startAnimation) return;

    // Subtle Mouse Parallax for cinematic feeling
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 15;
      const yPos = (clientY / window.innerHeight - 0.5) * 15;

      gsap.to(textRef.current, {
        x: xPos,
        y: yPos,
        duration: 2,
        ease: "power2.out"
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [startAnimation]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="z-10 text-center px-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={startAnimation ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="font-poppins text-xs md:text-sm text-rose-gold tracking-[0.4em] uppercase mb-8"
        >
          Welcome to your universe
        </motion.p>

        <motion.h1
          ref={textRef}
          initial={{ opacity: 0, filter: "blur(10px)", scale: 0.95 }}
          animate={startAnimation ? { opacity: 1, filter: "blur(0px)", scale: 1 } : {}}
          transition={{ duration: 2.5, delay: 0.5, ease: "easeOut" }}
          className="font-playfair text-4xl md:text-6xl lg:text-7xl text-[#5a3a41] text-glow leading-tight"
        >
          Happy Birthday,<br />
          <span className="font-great-vibes text-6xl md:text-8xl lg:text-[10rem] text-rose-gold block mt-6 drop-shadow-[0_0_15px_rgba(183,110,121,0.3)]">
            My Favorite Nagnoga
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={startAnimation ? { opacity: 1 } : {}}
          transition={{ duration: 2, delay: 2.5 }}
          className="mt-20 flex flex-col items-center"
        >
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#5a3a41]/60 mb-4 font-light">
            Scroll softly
          </div>
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#5a3a41]/30 to-transparent animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
}
