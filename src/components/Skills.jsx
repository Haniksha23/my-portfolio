import SectionWrapper from "./SectionWrapper";
import { motion } from "framer-motion";

function Skills() {

  const skills = [
    "PHP", "MySQL", "React",
    "Node.js", "WordPress", "Git"
  ];

  return (
    <section id="skills" className="py-28 px-16">

      <SectionWrapper>

        <h2 className="text-4xl font-bold text-center mb-16">
          Technical <span className="text-blue-500">Skills</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl hover:scale-110 transition duration-300"
            >
              {skill}
            </motion.div>
          ))}

        </div>

      </SectionWrapper>

    </section>
  );
}

export default Skills;
