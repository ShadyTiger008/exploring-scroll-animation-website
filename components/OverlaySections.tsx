"use client";

import { motion } from "framer-motion";

const Section = ({
  children,
  className = "",
  align = "center", // left, right, center
}: {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "right" | "center";
}) => {
  const alignmentClasses = {
    left: "items-start text-left",
    right: "items-end text-right",
    center: "items-center text-center",
  };

  return (
    <section
      className={`h-screen w-full flex flex-col justify-center px-6 md:px-20 max-w-[1400px] mx-auto pointer-events-none ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "-20% 0px -20% 0px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`flex flex-col gap-6 ${alignmentClasses[align]}`}
      >
        {children}
      </motion.div>
    </section>
  );
};

export default function OverlaySections() {
  return (
    <div className="relative z-10 w-full text-white">
      {/* Scroll Spacers to match timing */}
      {/* 
         Structure needs to align with 0-100% of scroll.
         Since scroll container will be long, we simply place these sections linearly.
      */}

      {/* HERO (0-15%) */}
      <Section align="center">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight text-shadow-premium leading-[0.9]">
          Land Rover Defender
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl text-white/80 font-light max-w-3xl leading-relaxed">
          Redefined for the impossible. <br />
          Iconic capability, re-engineered for the modern world.
        </p>
      </Section>

      {/* ENGINEERING (15-40%) */}
      <Section align="left">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-shadow-premium leading-[0.95]">
          Engineered without <br /> compromise.
        </h2>
        <p className="text-lg md:text-xl lg:text-2xl text-white/70 max-w-2xl leading-relaxed">
          Every component is designed for strength, durability, and precision.
          From the monocoque structure to advanced suspension systems, Defender
          is built to endure.
        </p>
      </Section>

      {/* CAPABILITY (40-65%) */}
      <Section align="right">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-shadow-premium leading-[0.95]">
          Capability that adapts.
        </h2>
        <p className="text-lg md:text-xl lg:text-2xl text-white/70 max-w-2xl leading-relaxed">
          Advanced drivetrain and intelligent systems respond to any terrain.
          Engineered for confidence on road, off road, and beyond.
        </p>
      </Section>

      {/* PERFORMANCE (65-85%) */}
      <Section align="left">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-shadow-premium leading-[0.95]">
          Purposeful design. <br /> Proven performance.
        </h2>
        <p className="text-lg md:text-xl lg:text-2xl text-white/70 max-w-2xl leading-relaxed">
          Every surface serves a function. Strength, balance, and refinement—working together.
        </p>
      </Section>

      {/* REASSEMBLY (85-100%) */}
      <Section align="center">
        <h2 className="text-6xl md:text-8xl lg:text-9xl font-bold text-shadow-premium leading-[0.9]">
          Built to go further.
        </h2>
        <p className="text-xl md:text-2xl lg:text-3xl text-white/80 mb-8 leading-relaxed">
          Land Rover Defender. Designed to endure.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 pointer-events-auto">
          <button className="bg-defender-green text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-green-800 transition-all shadow-2xl hover:shadow-green-900/50 hover:scale-105">
            Explore Defender
          </button>
          <button className="bg-white/10 backdrop-blur text-white border border-white/30 px-10 py-4 rounded-full text-lg font-semibold hover:bg-white/20 hover:border-white/50 transition-all shadow-2xl hover:scale-105">
            View Specifications
          </button>
        </div>
      </Section>
    </div>
  );
}
