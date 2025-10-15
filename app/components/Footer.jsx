"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

export default function Footer() {
  useEffect(() => {
    // Dynamically load Spline viewer script
    const script = document.createElement("script");
    script.type = "module";
    script.src =
      "https://unpkg.com/@splinetool/viewer@1.10.80/build/spline-viewer.js";
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  return (
    <footer className="relative overflow-hidden bg-[#F8FAFA] text-gray-800 py-24 px-6 md:px-20 border-t border-gray-200">
           {/* === Floating Light Orbs === */}
      <motion.div
        className="absolute top-10 left-20 w-[400px] h-[400px] bg-blue-300/20 rounded-full blur-[160px] z-[2]"
        animate={{ y: [0, 50, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-amber-200/20 rounded-full blur-[160px] z-[2]"
        animate={{ y: [0, -70, 0], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* === Main Content === */}
      <div className="relative z-10 max-w-6xl mx-auto text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight text-gray-900">
            Transform Your <br /> Home Today
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <button className="bg-gray-900 text-white px-10 py-4 rounded-full font-medium shadow-lg hover:shadow-xl hover:bg-gray-800 transition-all duration-300">
            Get a Quote
          </button>
        </motion.div>
      </div>

      {/* === Animated Divider === */}
      <motion.div
        className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-12"
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        viewport={{ once: true }}
      />

      {/* === Contact Section === */}
      <motion.div
        className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.9 }}
        viewport={{ once: true }}
      >
        <div>
          <p className="text-gray-500 mb-1">Email</p>
          <p className="font-semibold text-xl text-gray-900">
            Route34cabinets@gmail.com
          </p>
        </div>
        <div>
          <p className="text-gray-500 mb-1">Call</p>
          <p className="font-semibold text-xl text-gray-900">815 326 2485</p>
        </div>
        <div>
          <p className="text-gray-500 mb-1">Phone / WhatsApp</p>
          <p className="font-semibold text-xl text-gray-900">331 999 3084</p>
        </div>
      </motion.div>

      {/* === Bottom Divider === */}
      <motion.div
        className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mt-12"
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        viewport={{ once: true }}
      />
    </footer>
  );
}
