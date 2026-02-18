function Specialties() {
  return (
    <section className="py-24 px-16 text-center">

      <h2 className="text-4xl font-bold mb-16">
        My <span className="text-blue-500">Specialties</span>
      </h2>

      <div className="grid md:grid-cols-3 gap-10">

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl hover:shadow-blue-500/20 hover:shadow-xl transition duration-300">
          <h3 className="text-xl font-semibold mb-4">Backend Development</h3>
          <p className="text-gray-400">PHP, MySQL, REST APIs</p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl hover:shadow-purple-500/20 hover:shadow-xl transition duration-300">
          <h3 className="text-xl font-semibold mb-4">Full Stack Apps</h3>
          <p className="text-gray-400">React + Node Integration</p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl hover:shadow-blue-500/20 hover:shadow-xl transition duration-300">
          <h3 className="text-xl font-semibold mb-4">CMS & E-commerce</h3>
          <p className="text-gray-400">WordPress, WooCommerce</p>
        </div>

      </div>

    </section>
  );
}

export default Specialties;
