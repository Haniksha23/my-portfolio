function Navbar() {
  return (
    <nav className="fixed w-full top-0 bg-black/30 backdrop-blur-md px-10 py-4 flex justify-between items-center z-50">

      <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
        Haniksha
      </h1>

      <div className="space-x-8 hidden md:block">
        <a href="#about" className="hover:text-blue-400 transition">About</a>
        <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
        <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
        <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
      </div>

    </nav>
  );
}

export default Navbar;
