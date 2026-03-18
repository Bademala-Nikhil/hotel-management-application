import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import img1 from "../assets/resort1.png";
import img2 from "../assets/resort2.png";
import img3 from "../assets/resort3.png";
import img4 from "../assets/resort4.png";

const images = [img1, img2, img3, img4];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(slider);
  }, []);

  return (
    <section className="w-full bg-[#f2f2f2] pt-28 overflow-hidden">
      
      {/* HERO MAIN */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-10 items-center min-h-[80vh]">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ x: -120, opacity: 0, scale: 0.9 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          <motion.p
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-cyan-500 text-2xl font-medium"
          >
            Welcome to
          </motion.p>

          <motion.h1
            initial={{ x: -90, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-5xl md:text-7xl font-bold leading-tight text-black"
          >
            Nani Hotel <br /> Rooms
          </motion.h1>

          <motion.p
            initial={{ x: -70, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-gray-600 text-lg leading-10 max-w-xl"
          >
            Looking for a tranquil setting to relax and reenergize?  
            Nani Hotel Rooms offers premium comfort, luxury interiors,  
            and unforgettable hospitality designed for modern travelers.
          </motion.p>

          <motion.button
            whileHover={{
              scale: 1.05,
              backgroundColor: "#0891b2",
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-cyan-500 text-white px-8 py-4 rounded-full font-semibold shadow-xl transition-all duration-300"
          >
            Book Your Stay
          </motion.button>
        </motion.div>

        {/* RIGHT IMAGE SLIDER */}
        <motion.div
          initial={{ x: 140, opacity: 0, scale: 0.9 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative w-full h-[550px] rounded-3xl overflow-hidden shadow-2xl"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={images[current]}
              alt=""
              initial={{ scale: 1.15, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 1 }}
              whileHover={{ scale: 1.05 }}
              className="absolute w-full h-full object-cover rounded-3xl"
            />
          </AnimatePresence>
        </motion.div>
      </div>

      {/* STATS SECTION */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="mt-24 bg-[#f2f2f2] py-20"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 text-center">

          <motion.div whileHover={{ scale: 1.08 }}>
            <h2 className="text-6xl font-bold text-cyan-600">10+</h2>
            <p className="text-gray-700 mt-4 text-xl tracking-wide">
              VARIOUS SERVICES
            </p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.08 }}>
            <h2 className="text-6xl font-bold text-cyan-600">3+</h2>
            <p className="text-gray-700 mt-4 text-xl tracking-wide">
              DIFFERENT ROOMS
            </p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.08 }}>
            <h2 className="text-6xl font-bold text-cyan-600">10+</h2>
            <p className="text-gray-700 mt-4 text-xl tracking-wide">
              ENTERTAINMENT FACILITIES
            </p>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}