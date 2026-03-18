import { motion } from "framer-motion";

const amenities = [
  {
    title: "Conference Hall",
    desc: "Our hotel invites guests not only to relax, but also to host business meetings, conferences and seminars.",
  },
  {
    title: "Swimming Pool",
    desc: "A swimming pool built for relaxation and leisure with clear water and premium surroundings.",
  },
  {
    title: "Dining Room",
    desc: "Adjacent to the kitchen for convenience in serving, designed for elegant dining experiences.",
  },
  {
    title: "Bar",
    desc: "A full bar serving cocktails, wine and premium beverages in elegant atmosphere.",
  },
];

export default function AmenitiesSection() {
  return (
    <section className="w-full bg-[#f2f2f2] py-20 px-4 md:px-10 overflow-hidden">

      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black inline-block border-b-4 border-black pb-2">
            Our Arenas
          </h2>
        </motion.div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-8">

          {amenities.map((item, i) => (
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                x: i % 2 === 0 ? -100 : 100,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
              }}
              transition={{
                duration: 0.9,
                delay: i * 0.2,
              }}
              whileHover={{
                scale: 1.03,
                y: -5,
              }}
              className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500"
            >
              {/* TITLE */}
              <motion.h3
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-2xl font-bold mb-4 text-cyan-600"
              >
                {item.title}
              </motion.h3>

              {/* DESCRIPTION */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="text-gray-700 text-lg leading-8"
              >
                {item.desc}
              </motion.p>

              {/* LINE */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ delay: 0.5 }}
                className="h-[2px] bg-cyan-500 mt-6"
              />
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}