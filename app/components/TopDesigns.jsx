"use client";

import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useState } from "react";

const designs = [
  "/design-1.png",
  "/design-2.png",
  "/design-3.png",
  "/design-4.png",
  "/design-5.png",
  "/design-6.png",
];

export default function TopDesigns() {
  return (
    <section className="relative bg-[#F5FCFC] py-20 sm:py-28 px-4 sm:px-8 lg:px-24 overflow-hidden">
      {/* ✨ Floating Gradient Blurs */}
      <motion.div
        className="absolute top-[10%] left-[5%] w-[250px] sm:w-[400px] lg:w-[500px] h-[250px] sm:h-[400px] lg:h-[500px] bg-[#C69C6D]/30 blur-[120px] rounded-full"
        animate={{ y: [0, 60, 0], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[5%] right-[5%] w-[200px] sm:w-[350px] lg:w-[400px] h-[200px] sm:h-[350px] lg:h-[400px] bg-[#C8E7E6]/40 blur-[100px] rounded-full"
        animate={{ y: [0, -40, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-20 items-center lg:items-start relative z-10">
        {/* 🪶 Left Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full lg:w-1/3 text-center lg:text-left space-y-6"
        >
          <motion.p
            className="uppercase text-sm tracking-[0.2em] text-gray-500 font-semibold"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Discover
          </motion.p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Oswego’s <br />
            <span className="text-[#C69C6D] drop-shadow-md">Top Designs</span>
          </h2>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
            Explore the exquisite craftsmanship and innovative designs crafted
            by Oswego’s leading experts in cabinetry and countertops.
          </p>
        </motion.div>

        {/* 🧊 Right Gallery Grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {designs.map((src, index) => (
            <DesignCard key={index} src={src} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------
   🎨 Responsive 3D Card
--------------------------------*/
function DesignCard({ src, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    x.set(offsetX);
    y.set(offsetY);
  };

  const resetTilt = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, willChange: "transform" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true }}
      className="relative group w-full aspect-[4/3] rounded-3xl overflow-hidden bg-white/80 border border-white/40 backdrop-blur-xl shadow-[0_0_40px_rgba(0,0,0,0.1)] hover:shadow-[0_0_60px_rgba(198,156,109,0.3)] transition-all duration-700"
    >
      {/* Image Layer */}
      <Image
        src={src}
        alt={`Design ${index + 1}`}
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      {/* Gradient Overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-[#00000050] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"
        animate={{ opacity: [0.5, 0.7, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating Label */}
      <motion.div
        className="absolute bottom-6 left-6 text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={hovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.3 }}
      >
        <p className="text-xs sm:text-sm uppercase tracking-wide opacity-80">
          Premium Design
        </p>
        <h3 className="text-lg sm:text-xl font-semibold">
          Design {index + 1}
        </h3>
      </motion.div>

      {/* Glow Effect */}
      <motion.div
        className="absolute inset-0 rounded-3xl"
        animate={{
          boxShadow: hovered
            ? "0px 0px 50px 10px rgba(198,156,109,0.4)"
            : "0px 0px 0px rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.5 }}
      />
    </motion.div>
  );
}
