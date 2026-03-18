import { motion } from "framer-motion";

import img1 from "../assets/m1.jpeg";
import img2 from "../assets/m2.jpeg";
import img3 from "../assets/m3.jpeg";
import img4 from "../assets/m4.jpeg";
import img5 from "../assets/m5.jpeg";
import img6 from "../assets/m6.jpeg";
import img7 from "../assets/m7.jpeg";
import img8 from "../assets/m8.jpeg";
import img9 from "../assets/m9.jpeg";
import img10 from "../assets/resort2.png";

const gallery = [
  { img: img1, span: "md:col-span-2 md:row-span-2 h-[420px]" },
  { img: img2, span: "h-[200px]" },
  { img: img3, span: "h-[200px]" },
  { img: img4, span: "h-[220px]" },
  { img: img5, span: "md:col-span-2 h-[220px]" },
  { img: img6, span: "md:row-span-2 h-[420px]" },
  { img: img7, span: "h-[200px]" },
  { img: img8, span: "h-[200px]" },
  { img: img9, span: "md:col-span-2 h-[250px]" },
  { img: img10, span: "h-[250px]" },
];

export default function GalleryMosaic() {
  return (
    <section className="w-full bg-[#f2f2f2] py-24 px-4 md:px-10 overflow-hidden">

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <motion.h2
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center text-4xl md:text-5xl font-bold mb-16"
        >
          More Images From Our Resort
        </motion.h2>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">

          {gallery.map((item, i) => (
            <motion.div
              key={i}
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.12 }}
              whileHover={{
                scale: 1.03,
                rotate: 0.3,
              }}
              className={`overflow-hidden rounded-2xl shadow-xl ${item.span}`}
            >
              <img
                src={item.img}
                alt=""
                className="w-full h-full object-cover transition-all duration-700 hover:scale-110"
              />
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}