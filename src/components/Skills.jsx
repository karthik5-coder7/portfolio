import {
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import { SiMysql, SiExpress, SiEclipseide } from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

const skills = [
  { icon: <FaJava />, name: "Java", color: "text-red-400" },
  { icon: <FaHtml5 />, name: "HTML5", color: "text-orange-500" },
  { icon: <FaCss3Alt />, name: "CSS3", color: "text-blue-500" },
  { icon: <FaJsSquare />, name: "JavaScript", color: "text-yellow-400" },
  { icon: <FaReact />, name: "React.js", color: "text-cyan-400" },
  { icon: <FaNodeJs />, name: "Node.js", color: "text-green-500" },
  { icon: <SiExpress />, name: "Express.js", color: "text-gray-300" },
  { icon: <SiMysql />, name: "MySQL", color: "text-blue-400" },
  { icon: <FaGitAlt />, name: "Git", color: "text-orange-600" },
  { icon: <FaGithub />, name: "GitHub", color: "text-white" },
  { icon: <VscVscode />, name: "VS Code", color: "text-blue-400" },
  { icon: <SiEclipseide />, name: "Eclipse", color: "text-purple-400" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 bg-[#0f172a] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">Technical Skills</h2>

          <div className="w-28 h-1 bg-blue-500 mx-auto mt-5 rounded-full"></div>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg">
            Technologies and tools I use to develop responsive, scalable and
            modern web applications.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group bg-slate-900 rounded-3xl border border-slate-700 p-8 text-center hover:border-blue-500 hover:-translate-y-3 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300"
            >
              <div
                className={`text-6xl ${skill.color} mb-6 group-hover:scale-110 transition`}
              >
                {skill.icon}
              </div>

              <h3 className="text-xl font-semibold">{skill.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
