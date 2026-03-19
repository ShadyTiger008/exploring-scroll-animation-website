"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import clsx from "clsx";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  // Use motion value to simple state for performance if just checking threshold
  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  return (
    <motion.nav
      className={clsx(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b border-transparent",
        isScrolled
          ? "bg-black/80 backdrop-blur-xl py-3 border-white/10 shadow-2xl"
          : "bg-transparent py-5"
      )}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="text-white font-bold text-xl tracking-wider uppercase">
          Land Rover <span className="font-light text-white/80">Defender</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {["Overview", "Engineering", "Capability", "Technology", "Specs"].map(
            (item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-white/80 hover:text-white transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all group-hover:w-full"></span>
              </Link>
            )
          )}
        </div>

        {/* CTA */}
        <button className="bg-white text-black px-7 py-2.5 text-sm font-semibold rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:scale-105">
          Explore Defender
        </button>
      </div>
    </motion.nav>
  );
}
