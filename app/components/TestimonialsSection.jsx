"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Alex Johnson",
    image: "/test-1.png",
    comment:
      "Route 34 Cabinets and Countertops impressed us with their exceptional service and quality products. Our custom kitchen looks incredible, thanks to their expert team who worked efficiently and professionally. We highly recommend them for any cabinetry or countertop projects!",
  },
  {
    name: "Emily Carter",
    image: "/test-2.png",
    comment:
      "Route 34 Cabinets and Countertops transformed our kitchen into a masterpiece! The quality of their work exceeded expectations, and their attention to detail was remarkable. The team was professional and made the entire process seamless. Highly recommend them for any cabinetry or countertop needs!",
  },
  {
    name: "James Thompson",
    image: "/test-3.png",
    comment:
      "Route 34 Cabinets and Countertops did a fantastic job on our bathroom remodel. Their craftsmanship and dedication to customer satisfaction impressed us greatly. The team was punctual, friendly, and efficient. I couldn't be happier with the result!",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60, rotateX: -10 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.7,
      ease: "easeOut",
    },
  }),
};

export default function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FCFD] via-[#EEF9F9] to-[#F8FCFD] py-24 px-6 lg:px-20">
      {/* Background subtle glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(198,156,109,0.15),transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-16">
        {/* Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center space-y-6"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            What Our <span className="text-[#C69C6D]">Clients Say</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed text-lg">
            Discover how our craftsmanship has transformed homes and built lasting
            satisfaction among our valued clients.
          </p>
        </motion.div>

        {/* Testimonials */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i}
              whileHover={{
                scale: 1.04,
                rotateY: 5,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
              }}
              className="bg-white/80 backdrop-blur-xl border border-gray-100 shadow-md rounded-3xl p-8 flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-2"
            >
              <div className="relative w-20 h-20 mb-4">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="rounded-full object-cover shadow-md"
                />
              </div>

              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                {item.name}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {item.comment}
              </p>

              {/* Floating glow accent */}
              <div className="absolute inset-0 rounded-3xl opacity-0 hover:opacity-10 transition duration-500 bg-gradient-to-tr from-[#C69C6D] to-transparent blur-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
