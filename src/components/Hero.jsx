import { useEffect, useRef } from "react";
import gsap from "gsap";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaArrowDown,
} from "react-icons/fa";

import profile from "../assets/profile.jpeg";

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    gsap.from(heroRef.current, {
      opacity: 0,
      y: 80,
      duration: 1.2,
      ease: "power3.out",
    });
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-20 bg-slate-900 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-cyan-500/40 blur-[180px]"></div>

      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-purple-500/40 blur-[180px]"></div>

      <div
        ref={heroRef}
        className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center"
      >
        {/* Left */}
        <div>
          <p className="text-cyan-400 text-xl font-semibold mb-4">
            👋 Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight text-white">
            KARTHIK
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              MODEM
            </span>
            <br />
            KONDAGALLA
          </h1>

          <div className="mt-8 text-2xl md:text-3xl font-bold text-cyan-400">
            <TypeAnimation
              sequence={[
                "Java Full Stack Developer",
                2000,
                "React Developer",
                2000,
                "Backend Developer",
                2000,
                "Frontend Developer",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="mt-8 text-gray-200 text-lg leading-8 max-w-xl">
            Passionate Java Full Stack Developer with strong knowledge of Java,
            Advanced Java, JDBC, JSP, Servlets, React.js, Node.js, Express.js,
            MySQL and modern web technologies. I enjoy building responsive,
            scalable and user-friendly applications.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-10">
            <a
              href="#projects"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold text-white hover:scale-105 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-8 py-4 rounded-xl border border-cyan-400 text-white hover:bg-cyan-500 transition"
            >
              Hire Me
            </a>

            <a
              href="/resume.pdf"
              download
              className="px-8 py-4 rounded-xl border border-white text-white hover:bg-white hover:text-black transition flex items-center gap-2"
            >
              <FaDownload />
              Resume
            </a>
          </div>

          {/* Social */}
          <div className="flex gap-8 mt-10 text-3xl">
            <a
              href="https://github.com/karthik5-coder7"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/karthik5-coder/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:karthikmodemkondagalla@gmail.com"
              className="hover:text-cyan-400 transition"
            >
              <FaEnvelope />
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-14">
            <div>
              <h2 className="text-4xl font-bold text-cyan-400">5+</h2>
              <p className="text-gray-300">Projects</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-purple-400">10+</h2>
              <p className="text-gray-300">Technologies</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-green-400">2026</h2>
              <p className="text-gray-300">Graduate</p>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 blur-3xl opacity-70 animate-pulse"></div>

            <img
              src={profile}
              alt="Karthik"
              className="relative w-[420px] h-[420px] rounded-full object-cover border-8 border-slate-700 shadow-[0_0_80px_rgba(59,130,246,0.7)] hover:scale-105 transition duration-500"
            />
          </div>
        </div>
      </div>

      {/* Scroll Icon */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <FaArrowDown className="text-cyan-400 text-3xl" />
      </div>
    </section>
  );
}
