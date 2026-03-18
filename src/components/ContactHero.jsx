import { motion } from "framer-motion";
import heroBg from "../assets/bg.png";

export default function GalleryHero() {
  return (
    <motion.section
      initial={{ scale: 1.08, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1 }}
      className="pt-20 relative h-[300px]"
    >
      <img
        src={heroBg}
        alt=""
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
        <motion.h1
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-white text-5xl font-bold border-b-4 border-cyan-400"
        >
          Contect Us
        </motion.h1>
      </div>
    </motion.section>
  );
}