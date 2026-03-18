import { motion } from "framer-motion";

import place1 from "../assets/place1.png";
import place2 from "../assets/place2.png";
import place3 from "../assets/place3.png";
import place4 from "../assets/place4.png";

const places = [
  {
    img: place1,
    title: "Temple",
    distance: "2.6 km",
  },
  {
    img: place2,
    title: "Temple",
    distance: "8.5 km",
  },
  {
    img: place3,
    title: "Torist place",
    distance: "7 km",
  },
  {
    img: place4,
    title: "Adventures",
    distance: "16 km",
  },
];

export default function NearbyPlaces() {
  return (
    <section className="w-full bg-[#f2f2f2] py-24 px-4 md:px-10 overflow-hidden">
      
      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <motion.h2
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl font-bold text-center mb-16"
        >
          Places Nearby
        </motion.h2>

        {/* GRID */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">

          {places.map((place, i) => (
            <motion.div
              key={i}
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer"
            >
              <img
                src={place.img}
                alt=""
                className="w-full h-64 object-cover transition-all duration-700 hover:scale-105"
              />

              <div className="p-4">
                <h3 className="font-semibold text-lg">{place.title}</h3>
                <p className="text-cyan-500 mt-2">{place.distance}</p>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}