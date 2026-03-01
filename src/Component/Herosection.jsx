import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import img1 from "../assets/heroimg.png"; // Replace with your hero image path

const Herosection = () => {
  return (
    <section
      className="relative pt-24 min-h-screen flex items-center justify-center text-white"
      style={{
        backgroundImage: `url(${img1})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        

      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 z-10"></div>

      {/* Content */}
      <motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="relative z-20 text-center px-4 max-w-5xl"
>
  <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
    Redefining Interior Spaces
  </h1>
  <p className="text-lg md:text-xl text-[#f1f1f1]">
    Experience innovative, tailor-made designs that elevate your lifestyle.
  </p>
  <p className="text-lg md:text-xl text-[#f1f1f1] mb-6">
    Let’s bring your vision to life—starting now.
  </p>
  <div className="flex justify-center gap-4">
    <Link to="/">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-lg font-semibold text-base shadow-lg transition-all duration-300"
      >
        Get in Touch
      </motion.button>
    </Link>
  </div>
</motion.div>

    </section>
  );
};

export default Herosection;
