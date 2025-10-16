"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import Button from "./Button";
import { object } from "framer-motion/client";

export default function HeroSection() {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "module";
    script.src =
      "https://unpkg.com/@splinetool/viewer@1.10.80/build/spline-viewer.js";
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  return (
    <section className="relative min-h-screen w-full flex flex-col md:flex-row items-center justify-between px-10 md:px-20 overflow-hidden bg-gradient-to-br from-[#F5FCFC] via-[#F5FCFC] to-[#e2e7f0]">

      {/* === Subtle Ambient Glows === */}
      <motion.div
        className="absolute top-0 left-[-10%] w-[50vw] h-[80vh] bg-blue-300/20 blur-[100px] z-[1]"
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-[-10%] w-[50vw] h-[80vh] bg-purple-300/20 blur-[100px] z-[1]"
        animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.05, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* === Floating Depth Particles === */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[2]">
        {[...Array(20)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-1.5 h-1.5 bg-gray-400/20 rounded-full blur-[2px]"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.4, 0.1],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* === LEFT: Text Content === */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-xl space-y-6 text-left mt-32 md:mt-0"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          ROUTE 34
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Cabinets & Countertops
          </span>
        </motion.h1>

        <motion.p
          className="text-gray-700 text-lg md:text-xl leading-relaxed max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          Precision craftsmanship meets modern design. Experience cabinetry and
          countertops built to perfection.
        </motion.p>

        <motion.div
          className="flex gap-6 mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          <Button label="Contact Us" />
          <Button label="Explore Services" outlined />
        </motion.div>
      </motion.div>

      {/* === RIGHT: 3D Spline Model (Seamlessly Integrated) === */}
      <motion.div
        className="relative z-10 w-full sm:w-[90%] md:w-[60%] h-[50vh] sm:h-[70vh] md:h-[90vh] mt-10 md:mt-0 mx-auto"
      >
        <spline-viewer
          url="https://prod.spline.design/lQ9nXfzubWKQReQI/scene.splinecode"
          background="transparent"
          style={{
            width: "100%",
            height: "100%",
            border: "none",
            background: "transparent",
          }}
        ></spline-viewer>
      </motion.div>
    </section>
  );
}
