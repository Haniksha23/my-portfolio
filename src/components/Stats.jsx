import { motion } from "framer-motion";

function Stats() {
 const data = [
  { number: "3", label: "Projects Built" },
  { number: "1", label: "Live Website" },
  { number: "1", label: "Ongoing System" },
];


  return (
    <section className="py-24 px-16 text-center">

      <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">

        {data.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl"
          >
            <h3 className="text-4xl font-bold text-blue-500">
              {item.number}
            </h3>
            <p className="text-gray-400 mt-4">{item.label}</p>
          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default Stats;
