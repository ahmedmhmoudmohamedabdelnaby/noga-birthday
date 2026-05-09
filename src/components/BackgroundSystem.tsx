"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function BackgroundSystem() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: { x: number; y: number; radius: number; vx: number; vy: number; alpha: number }[] = [];
    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener("resize", resize);
    resize();

    // Create particles
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2 - 0.1, // Slight upward drift
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(183, 110, 121, ${p.alpha})`;
        ctx.fill();
        
        // Soft glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = "rgba(183, 110, 121, 0.4)";
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Base Deep Background */}
      <div className="fixed inset-0 z-[-3] bg-mystic-dark" />
      
      {/* Animated Breathing Gradient Mesh */}
      <motion.div
        animate={{
          background: [
            "radial-gradient(circle at 20% 30%, rgba(255,230,235,0.8) 0%, rgba(255,245,248,0) 50%)",
            "radial-gradient(circle at 80% 70%, rgba(255,225,230,0.8) 0%, rgba(255,245,248,0) 50%)",
            "radial-gradient(circle at 20% 30%, rgba(255,230,235,0.8) 0%, rgba(255,245,248,0) 50%)",
          ],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="fixed inset-0 z-[-2] opacity-80"
      />

      {/* Drifting Cinematic Particles */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-[-1] pointer-events-none opacity-60"
      />

      {/* Soft Film Grain Overlay */}
      <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.04] mix-blend-multiply">
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>
      
      {/* Soft Vignette */}
      <div className="fixed inset-0 z-40 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_40%,rgba(255,240,245,0.8)_100%)]" />
    </>
  );
}
