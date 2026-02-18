import SectionWrapper from "./SectionWrapper";

function About() {
  return (
    <section id="about" className="py-28 px-16">
      <SectionWrapper>

        <h2 className="text-4xl font-bold text-center mb-12">
          About <span className="text-blue-500">Me</span>
        </h2>

       <p className="text-gray-400 text-lg leading-8 max-w-3xl mx-auto text-center">
  I am a backend-focused developer passionate about building reliable
  and scalable web systems. With practical experience in PHP, MySQL,
  and API integration, I have developed live client projects and
  business management applications.
  <br /><br />
  I believe in writing clean, optimized code and continuously improving
  my frontend and full-stack capabilities using modern technologies
  like React and Node.js.
</p>
      </SectionWrapper>
    </section>
  );
}

export default About;
