import { useState } from "react";
import { Link } from "react-scroll";
import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const links = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "contact",
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/70 backdrop-blur-xl border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        {/* Logo */}
        <div>
          <h1 className="text-3xl font-black tracking-wide bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
            KARTHIK
          </h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((item) => (
            <Link
              key={item}
              to={item}
              smooth={true}
              duration={600}
              offset={-70}
              spy={true}
              activeClass="text-blue-400"
              className="capitalize cursor-pointer text-gray-300 hover:text-blue-400 transition font-medium"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Right Icons */}
        <div className="hidden lg:flex items-center gap-5">
          <a
            href="https://github.com/karthik5-coder7"
            target="_blank"
            rel="noreferrer"
            className="text-2xl hover:text-blue-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/karthik5-coder/"
            target="_blank"
            rel="noreferrer"
            className="text-2xl hover:text-blue-400 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="/MODEM KONDAGALLA KARTHIK RESUME.pdf"
            download
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 transition"
          >
            <FaDownload />
            Resume
          </a>
        </div>

        {/* Mobile Button */}
        <button
          className="lg:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-slate-900 border-t border-slate-800">
          {links.map((item) => (
            <Link
              key={item}
              to={item}
              smooth={true}
              duration={600}
              offset={-70}
              spy={true}
              onClick={() => setMenuOpen(false)}
              className="block px-8 py-5 capitalize border-b border-slate-800 hover:bg-slate-800 cursor-pointer"
            >
              {item}
            </Link>
          ))}

          <div className="flex justify-center gap-8 py-6">
            <a
              href="https://github.com/karthik5-coder7"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub size={26} />
            </a>

            <a
              href="https://www.linkedin.com/in/karthik5-coder/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin size={26} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
