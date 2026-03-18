import { motion } from "framer-motion";

import g1 from "../assets/m1.jpeg";
import g2 from "../assets/m2.jpeg";
import g3 from "../assets/m3.jpeg";
import g4 from "../assets/m4.jpeg";
import g5 from "../assets/m5.jpeg";

const images = [g1, g2, g3, g4, g5];

export default function AboutMovingGallery() {
  return (
    <section className="w-full overflow-hidden bg-[#f2f2f2] py-20 px-4">

      <div className="w-full overflow-hidden">

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: "linear",
          }}
          className="flex gap-6 min-w-max"
        >
          {[...images, ...images].map((img, i) => (
            <motion.div
              key={i}
              whileHover={{
                scale: 1.05,
              }}
              className="flex-shrink-0"
            >
              <img
                src={img}
                alt=""
                className="
                  w-[220px]
                  sm:w-[260px]
                  md:w-[320px]
                  h-[180px]
                  sm:h-[200px]
                  md:h-[220px]
                  object-cover
                  rounded-2xl
                  shadow-xl
                  transition-all
                  duration-500
                "
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}