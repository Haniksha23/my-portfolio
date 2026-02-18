import { motion } from "framer-motion";

function Projects() {
  return (
    <section id="projects" className="py-28 px-16">

      <h2 className="text-4xl font-bold text-center mb-20">
        My <span className="text-blue-500">Projects</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl"
        >
          <h3 className="text-2xl font-semibold mb-4">
            Billing & Inventory System
          </h3>
          <p className="text-gray-400">
            PHP & MySQL based business management system.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl"
        >
          <h3 className="text-2xl font-semibold mb-4">
            Sushil Sales (Live Website)
          </h3>
          <p className="text-gray-400">
            Live deployed business website.
          </p>
        </motion.div>
        <motion.div
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl"
>
  <h3 className="text-2xl font-semibold mb-3">
    Vendor Login & Management System
  </h3>

  <p className="text-gray-400 mb-4">
    Role-based vendor authentication system built using PHP & MySQL.
    Includes secure login, vendor dashboard, session handling,
    and CRUD-based product management.
  </p>

  <div className="flex gap-4 text-sm text-blue-400">
    <span>PHP</span>
    <span>MySQL</span>
    <span>Session Auth</span>
  </div>

  <p className="mt-4 text-yellow-400 text-sm">
    ● Demo Available on Request
  </p>
</motion.div>


      </div>

    </section>
  );
}

export default Projects;
