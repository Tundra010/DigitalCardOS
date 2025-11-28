"use client";

import { useEffect, useRef } from "react";
import FrostedCard from "./FrostedCard";
import ScrollIndicator from "./ScrollIndicator";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HeroWrapper() {
  const heroRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const yCard = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -120]);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    const hero = heroRef.current;
    if (!spotlight || !hero) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      spotlight.style.left = `${x}px`;
      spotlight.style.top = `${y}px`;
    };

    hero.addEventListener("mousemove", handleMouseMove);
    return () => hero.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={heroRef} className="relative w-full flex flex-col items-center pt-32 pb-28 px-8 text-center overflow-hidden">
      <div ref={spotlightRef} className="pointer-events-none absolute w-[250px] h-[250px] rounded-full bg-gradient-radial from-white/60 to-transparent blur-3xl opacity-50 transition-transform duration-200 -z-10" />

      <motion.div style={{ y: yText }} className="z-20">
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-[#0B1629]">
          Your Digital Identity,
          <br />
          Reimagined.
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mt-6 max-w-2xl mx-auto">
          Create and share your interactive smart business card — complete with calls, bookings, QR, links, and more.
        </p>
      </motion.div>

      <motion.div style={{ y: yCard }} className="mt-20 z-30">
        <FrostedCard />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.6, 0], x: ["-20%", "120%"] }}
        transition={{ duration: 5, repeat: Infinity, repeatDelay: 6 }}
        className="pointer-events-none absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent blur-[90px] opacity-0"
      />
      <ScrollIndicator />
    </div>
  );
}
