import {
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import { SiMysql } from "react-icons/si";

const tech = [
  { icon: <FaJava />, name: "Java" },
  { icon: <FaHtml5 />, name: "HTML5" },
  { icon: <FaCss3Alt />, name: "CSS3" },
  { icon: <FaJs />, name: "JavaScript" },
  { icon: <FaReact />, name: "React" },
  { icon: <FaNodeJs />, name: "Node.js" },
  { icon: <SiMysql />, name: "MySQL" },
  { icon: <FaGitAlt />, name: "Git" },
  { icon: <FaGithub />, name: "GitHub" },
];

export default function TechStack() {
  return (
    <section className="py-24 bg-black text-white">
      <div className="max-w-6xl mx-auto px-8">
        <h2 className="text-5xl font-bold text-center mb-16">Tech Stack</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {tech.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-2xl p-8 text-center border border-slate-700 hover:border-cyan-400 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl text-cyan-400 mb-5">{item.icon}</div>

              <h3>{item.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
