import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import img1 from "../assets/resort3.png";
import img2 from "../assets/resort2.png";
import img3 from "../assets/resort1.png";

const images = [img1, img2, img3];

export default function AboutSliderSection() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  const next = () =>
    setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <section className="w-full py-24 px-4 md:px-10 bg-[#f2f2f2]">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* IMAGE */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={images[index]}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.8 }}
              className="w-full h-[450px] object-cover rounded-2xl shadow-xl"
            />
          </AnimatePresence>

          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow"
          >
            <ChevronRight />
          </button>
        </div>

        {/* TEXT */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl font-bold mb-6 text-cyan-700">
            Welcome To Nani Hotel Rooms
          </h2>

          <p className="text-gray-700 text-lg leading-8">
            Experience luxury comfort, premium services and peaceful
            surroundings with elegant hospitality.
          </p>
        </motion.div>
      </div>
    </section>
  );
}