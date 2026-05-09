"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroScreen({ 
  onFadeStart 
}: { 
  onFadeStart: () => void 
}) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const fadeStartTimer = setTimeout(() => {
      onFadeStart();
      setIsVisible(false);
    }, 4000);

    return () => clearTimeout(fadeStartTimer);
  }, [onFadeStart]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#fff5f8]"
        >
          <motion.div
            initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
            className="text-center px-6"
          >
            <h1 className="font-playfair text-xl md:text-3xl text-[#5a3a41] tracking-widest font-light text-glow">
              A little universe made just for you...
            </h1>
            <motion.div 
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 2.5, ease: "easeInOut", delay: 1.5 }}
              className="h-[1px] bg-gradient-to-r from-transparent via-rose-gold/50 to-transparent mt-6 mx-auto w-[80%]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
