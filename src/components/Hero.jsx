import { TypeAnimation } from "react-type-animation";
import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-between px-16 pt-32 relative z-10">

      <div className="max-w-xl">

        <h1 className="text-6xl font-bold leading-tight">
          Hi, I'm <span className="text-blue-500">Haniksha Jain</span>
        </h1>

        <TypeAnimation
          sequence={[
            "Backend Developer",
            1500,
            "Full Stack Developer",
            1500,
            "React & Node Enthusiast",
            1500,
          ]}
          speed={50}
          repeat={Infinity}
          className="text-xl text-gray-400 mt-6 block"
        />

        <div className="mt-8 flex gap-6">
          <a
            href="#projects"
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full shadow-lg hover:scale-105 transition duration-300"
          >
            View Projects
          </a>

          <a
            href="/Haniksha_Jain_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-white/20 rounded-full hover:bg-white/10 transition duration-300"
          >
            View Resume
          </a>
        </div>
      </div>

      <div className="relative mt-12 md:mt-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 blur-2xl opacity-30 rounded-2xl"></div>
        <img
          src={profile}
          alt="profile"
          className="relative w-96 rounded-2xl shadow-2xl"
        />
      </div>

    </section>
  );
}

export default Hero;
