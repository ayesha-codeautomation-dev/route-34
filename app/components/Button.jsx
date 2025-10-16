"use client";
import { motion } from "framer-motion";

export default function Button({ label, outlined = false }) {
  return (
    <motion.button
      whileHover={{
        scale: 1.07,
        boxShadow: outlined
          ? "0 0 20px rgba(56, 189, 248, 0.4)" // Blue glow for outlined
          : "0 0 25px rgba(56, 189, 248, 0.6)",
        y: -2,
      }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 240, damping: 14 }}
      className={`relative overflow-hidden z-[50] px-8 py-3 rounded-full font-semibold text-base md:text-lg tracking-wide transition-all duration-300 backdrop-blur-xl
      ${
        outlined
          ? "border border-blue-400 text-blue-500 hover:bg-blue-100/40"
          : "bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white shadow-lg hover:from-cyan-500 hover:to-purple-700"
      }`}
    >
      {/* === Glow layer for filled buttons === */}
      {!outlined && (
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 opacity-0 blur-xl"
          whileHover={{ opacity: 0.4 }}
          transition={{ duration: 0.4 }}
        />
      )}

      {/* === Floating text === */}
      <motion.span
        className="relative z-10"
        animate={{ y: [0, -2, 0] }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: Math.random(),
        }}
      >
        {label}
      </motion.span>
    </motion.button>
  );
}
