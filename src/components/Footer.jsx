import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-10 border-t border-slate-800">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-cyan-400">
          Modem Kondagalla Karthik
        </h2>

        <p className="mt-3 text-gray-400">Java Full Stack Developer</p>

        <div className="flex justify-center gap-8 text-3xl mt-8">
          {/* GitHub */}

          <a
            href="https://github.com/karthik5-coder7"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub className="hover:text-cyan-400 transition" />
          </a>

          {/* LinkedIn */}

          <a
            href="https://www.linkedin.com/in/karthik5-coder/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="hover:text-cyan-400 transition" />
          </a>

          {/* Email */}

          <a href="mailto:karthikmodemkondagalla@gmail.com" aria-label="Email">
            <FaEnvelope className="hover:text-cyan-400 transition" />
          </a>
        </div>

        <p className="mt-8 text-gray-500">
          © 2026 Modem Kondagalla Karthik. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
