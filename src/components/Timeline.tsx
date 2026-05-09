"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const timelineData = [
  { title: "First Message", date: "january 29, 2019", description: "The message that started it all, a simple hello that changed everything.", image: "/images/first chat.png" },
  { title: "First Call", date: "May 11,2019", description: "Hours felt like seconds. I knew my life was never going to be the same.", image: "/images/first call.png" },
  { title: "First Date", date: "May 11,2019", description: "The most nervous and excited I've ever been. Your smile lit up the room.", image: "/images/frist date.jpeg" },
  { title: "The Moment I Knew", date: "December 10 ,2018", description: "Looking at you as the year ended, I knew I wanted to spend every year with you.", image: "/images/knew.jpeg" },
  { title: "Engagement", date: "Feb 12,2026", description: "The easiest 'Yes' in the universe. Our story is just beginning.", image: "/images/engagment.jpeg" },
];

export default function Timeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!sectionRef.current) return;

    // Draw the line down
    gsap.fromTo(lineRef.current,
      { height: "0%" },
      {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 1,
        }
      }
    );

    // Fade in items
    itemsRef.current.forEach((item) => {
      if (!item) return;
      gsap.fromTo(item,
        { opacity: 0, y: 50, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 px-4 min-h-screen">
      <div className="max-w-4xl mx-auto relative">
        {/* The glowing line */}
        <div className="absolute left-[50%] top-0 bottom-0 w-[1px] bg-[#5a3a41]/10 hidden md:block" />
        <div
          ref={lineRef}
          className="absolute left-[50%] top-0 w-[2px] bg-gradient-to-b from-rose-gold via-soft-pink to-rose-gold hidden md:block shadow-[0_0_15px_rgba(183,110,121,0.5)]"
        />

        <div className="space-y-32">
          {timelineData.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={index}
                ref={(el) => { itemsRef.current[index] = el; }}
                className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Content Side */}
                <div className={`md:w-1/2 p-6 flex flex-col ${isEven ? 'md:items-start md:pl-16' : 'md:items-end md:pr-16 text-right'}`}>
                  <h3 className="font-playfair text-3xl md:text-4xl text-[#5a3a41] mb-2">{item.title}</h3>
                  <p className="font-poppins text-xs text-rose-gold/80 uppercase tracking-widest mb-4">{item.date}</p>
                  <p className="font-poppins text-[#5a3a41]/80 font-light leading-relaxed max-w-sm">
                    {item.description}
                  </p>
                </div>

                {/* Center Node */}
                <div className="hidden md:flex absolute left-[50%] -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-rose-gold shadow-[0_0_10px_rgba(183,110,121,0.5)] z-10" />

                {/* Image Placeholder Side */}
                <div className="md:w-1/2 p-6 w-full mt-6 md:mt-0">
                  <div className={`w-full max-w-[280px] h-[380px] rounded-sm glass overflow-hidden relative mx-auto flex items-center justify-center ${isEven ? 'md:mr-auto md:ml-0' : 'md:ml-auto md:mr-0'}`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-rose-gold/10 to-transparent mix-blend-overlay z-10 pointer-events-none" />
                    {item.image && (
                      <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover z-0" />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
