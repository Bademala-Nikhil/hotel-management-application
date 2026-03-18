import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import img1 from "../assets/resort1.png";
import img2 from "../assets/resort2.png";
import img3 from "../assets/resort3.png";
import img4 from "../assets/resort4.png";

const images = [img1, img2, img3, img4];

export default function GallerySlider() {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section className="bg-[#f2f2f2] py-20 px-4">

      <div className="max-w-6xl mx-auto flex items-center justify-center gap-6">

        <button onClick={prev} className="bg-white p-4 rounded-xl shadow-lg">
          <ChevronLeft size={32} />
        </button>

        <div className="w-full max-w-3xl">

          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={images[current]}
              alt=""
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full h-[500px] object-cover rounded-2xl shadow-xl"
            />
          </AnimatePresence>

          <div className="flex justify-center gap-3 mt-6 flex-wrap">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setCurrent(i)}
                className={`w-20 h-20 rounded-lg cursor-pointer border-4 ${
                  current === i ? "border-cyan-500" : "border-transparent"
                }`}
              />
            ))}
          </div>
        </div>

        <button onClick={next} className="bg-white p-4 rounded-xl shadow-lg">
          <ChevronRight size={32} />
        </button>
      </div>
    </section>
  );
}