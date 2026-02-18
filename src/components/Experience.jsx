function Experience() {
  return (
    <section id="experience" className="py-28 px-16">

      <h2 className="text-4xl font-bold text-center mb-20">
        My <span className="text-blue-500">Journey</span>
      </h2>

      <div className="max-w-4xl mx-auto space-y-12">

        {/* Internship */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl">
          <h3 className="text-xl font-semibold">
            Development Intern – Bytefaze Technologies
          </h3>
          <p className="text-gray-400 mt-3">
            Built responsive web interfaces using HTML, CSS, and JavaScript.
            Integrated frontend with backend APIs and worked with Git & GitHub
            for version control.
          </p>
        </div>

        {/* Live Client Project */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl">
          <h3 className="text-xl font-semibold">
            Live Client Website – Sushil Sales
          </h3>
          <p className="text-gray-400 mt-3">
            Developed and deployed a live business website.
            Implemented dynamic content handling and optimized UI for
            performance and responsiveness.
          </p>

          <a
            href="https://sushilsales.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-blue-400 hover:underline"
          >
            View Live Website →
          </a>
        </div>

        {/* Ongoing Project */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl">
          <h3 className="text-xl font-semibold">
            Billing & Inventory Management System (Demo)
          </h3>
          <p className="text-gray-400 mt-3">
            Vyapar-like web application built using PHP and MySQL.
            Includes product management, invoice generation,
            stock tracking, and role-based authentication.
            Currently under enhancement.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Experience;
