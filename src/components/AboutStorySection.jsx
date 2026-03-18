import { motion } from "framer-motion";

const paragraphs = [
  "In the late 1990's, Nani Hotel Rooms began with a simple vision of offering comfortable hospitality and memorable guest experiences with dedication and warmth.",

  "Over the years, our hotel has grown by winning hearts through quality service, elegant rooms, and customer-first hospitality standards that continue today.",

  "Guests visiting our hotel experience peaceful surroundings, comfort, premium facilities, and personalized attention that make every stay memorable.",

  "Our commitment has expanded into premium dining, events, luxury accommodation, and modern facilities designed to serve both family and business travelers.",

  "Today, the next generation continues building the hotel with innovation, trust, and quality service, making Nani Hotel Rooms a symbol of comfort and excellence.",
];

export default function AboutStorySection() {
  return (
    <section className="w-full bg-[#f2f2f2] py-24 px-4 md:px-10 overflow-hidden">

      <div className="max-w-5xl mx-auto">

        {/* SMALL TITLE */}
        <motion.p
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-cyan-600 font-semibold uppercase tracking-widest mb-4"
        >
          Our Story
        </motion.p>

        {/* MAIN TITLE */}
        <motion.h2
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold mb-12"
        >
          A Brief History
        </motion.h2>

        {/* PARAGRAPHS */}
        <div className="space-y-10">

          {paragraphs.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="text-gray-700 text-lg md:text-xl leading-9"
            >
              {para}
            </motion.p>
          ))}

        </div>
      </div>
    </section>
  );
}