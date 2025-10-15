"use client";

import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

const services = [
  {
    title: "Custom Cabinet Design",
    image: "/cabinet-1.png",
  },
  {
    title: "Quality Countertop Installation",
    image: "/cabinet-2.png",
  },
  {
    title: "Cabinet Refinishing Solutions",
    image: "/cabinet-3.png",
  },
  {
    title: "Comprehensive Remodeling Services",
    image: "/cabinet-4.png",
  },
];

export default function CabinetSolutions() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-150, 150], [12, -12]);
  const rotateY = useTransform(x, [-150, 150], [-12, 12]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const offsetX = e.clientX - innerWidth / 2;
      const offsetY = e.clientY - innerHeight / 2;
      x.set(offsetX / 10);
      y.set(offsetY / 10);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [x, y]);

  return (
    <section className="relative bg-[#F5FCFC] py-28 px-6 lg:px-20 overflow-hidden">
      {/* Floating Ambient Lights */}
      <motion.div
        className="absolute top-[-10%] left-[5%] w-[500px] h-[500px] bg-[#C8E7E6]/60 rounded-full blur-[180px]"
        animate={{ y: [0, 60, 0], opacity: [0.6, 0.8, 0.6] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-10%] right-[5%] w-[500px] h-[500px] bg-[#C69C6D]/40 rounded-full blur-[200px]"
        animate={{ y: [0, -80, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative text-center mb-20 z-10"
      >
        <motion.h2
          className="text-4xl lg:text-6xl font-bold text-gray-900"
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          Custom{" "}
          <span className="text-[#C69C6D] drop-shadow-md">
            Cabinet Solutions
          </span>
        </motion.h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-relaxed text-lg">
          From design to installation, our cabinetry experts craft
          transformative spaces that blend elegance and functionality.
        </p>
      </motion.div>

      {/* Service Cards */}
      <div className="relative z-10 flex flex-col gap-16 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={index}
            style={{ rotateX, rotateY }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: index * 0.2,
              ease: "easeOut",
            }}
            className={`relative group flex flex-col lg:flex-row items-center rounded-[2rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.1)] border border-white/40 backdrop-blur-lg bg-white/80 hover:shadow-[0_0_80px_rgba(198,156,109,0.3)] transition-all duration-700 ${
              index % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* Image Section */}
            <div className="relative w-full lg:w-1/2 h-72 lg:h-[420px] overflow-hidden">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-[#00000040] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"
                animate={{ opacity: [0.4, 0.6, 0.4] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            {/* Text Section */}
            <div className="w-full lg:w-1/2 p-10 md:p-16 text-center lg:text-left">
              <motion.h3
                className="text-3xl md:text-4xl font-semibold text-gray-900 mb-3"
                whileHover={{ scale: 1.05, color: "#C69C6D" }}
                transition={{ duration: 0.3 }}
              >
                {service.title}
              </motion.h3>
              <motion.p
                className="text-gray-700 text-lg leading-relaxed"
                animate={{ opacity: [1, 0.9, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                Transform your kitchen or workspace with our professional{" "}
                {service.title.toLowerCase()} solutions — designed with precision,
                built to last.
              </motion.p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Dust Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-[3px] h-[3px] bg-[#C69C6D]/30 rounded-full blur-[2px]"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -60, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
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
