"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import Button from "./Button";

export default function HeroSection() {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "module";
    script.src =
      "https://unpkg.com/@splinetool/viewer@1.10.80/build/spline-viewer.js";
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  const faqs = [
    {
      q: "Do you offer custom designs?",
      a: "Yes, every project is tailored to your space, style, and needs.",
    },
    {
      q: "How long does installation take?",
      a: "Our typical installation timeline is 2–4 weeks depending on complexity.",
    },
    {
      q: "Do you provide 3D design previews?",
      a: "Yes, we provide 3D models and design previews before production.",
    },
  ];

  return (
    <section className="relative min-h-screen w-full flex items-center justify-between overflow-hidden px-10 md:px-20">
      {/* === 3D Background === */}
      <div className="absolute inset-0 z-0">
        <spline-viewer
          url="https://prod.spline.design/L00rEyEH5MYV2XzY/scene.splinecode"
          class="w-full h-full"
        ></spline-viewer>
      </div>

      {/* === Gradient Overlay === */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent z-[1]" />



      {/* === Animated Ambient Elements === */}
      <motion.div
        className="absolute top-20 left-40 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl z-[2]"
        animate={{ x: [0, 40, 0], y: [0, 20, 0], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-32 right-52 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl z-[2]"
        animate={{ x: [0, -40, 0], y: [0, -30, 0], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* === Left Side: FAQs === */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-xl p-8 rounded-3xl"
      >
        
      {/* === Right Side: Hero Text === */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-left max-w-2xl space-y-6"
      >
        <motion.h1
          className="text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-tight drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          ROUTE 34
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
            Cabinets & Countertops
          </span>
        </motion.h1>

        <motion.p
          className="text-gray-200 text-lg md:text-xl leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          Precision craftsmanship meets modern design. Experience cabinetry and
          countertops built to perfection.
        </motion.p>

        <motion.div
          className="flex justify-start gap-6 mt-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          <Button label="Contact Us" />
          <Button label="Explore Services" outlined />
        </motion.div>
      </motion.div>
      
      </motion.div>


      {/* === Floating Depth Particles === */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[1]">
        {[...Array(30)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-2 h-2 bg-white/10 rounded-full blur-sm"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.7, 0.2],
              scale: [1, 1.6, 1],
            }}
            transition={{
              duration: 5 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </section>
  );
}
