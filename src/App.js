import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Specialties from "./components/Specialties";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Stats from "./components/Stats";

function App() {
  return (
    <div className="relative min-h-screen bg-[#0b0f1a] text-white overflow-hidden">
<div className="absolute top-20 right-20 w-20 h-20 bg-blue-500/20 rounded-full blur-2xl animate-pulse"></div>
<div className="absolute bottom-40 left-20 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl animate-pulse"></div>

      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-transparent blur-3xl"></div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <Navbar />
      <Hero />
      <Specialties />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
      <Stats />
    </div>
  );
}

export default App;
