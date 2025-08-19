import React from "react";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <div className="relative bg-gray-900 text-white h-screen flex items-center justify-center">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="news background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold leading-tight"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Stay Updated with <span className="text-red-500">Breaking News</span>
        </motion.h1>

        <motion.p
          className="mt-4 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          Your one-stop destination for the latest headlines, in-depth analysis,
          and live updates from around the world.
        </motion.p>

        <motion.div
          className="mt-6 flex justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <button className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-full text-lg font-semibold shadow-lg transition-all duration-300">
            Start Reading
          </button>
          <button className="px-6 py-3 border border-gray-300 hover:bg-gray-800 rounded-full text-lg font-semibold transition-all duration-300">
            Latest Headlines
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
