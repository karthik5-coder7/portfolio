import { FaGithub, FaExternalLinkAlt, FaStar } from "react-icons/fa";
import zestgo from "../assets/ZestGo.png";

const projects = [
  {
    title: "ZestGo Restaurant Food Ordering App",
    image: zestgo,
    featured: true,
    description:
      "A complete Java Full Stack restaurant food ordering application where users can browse restaurants, explore menus, add food to the cart, place orders, manage favorites, and securely log in. The project follows the MVC architecture using JSP, Servlets, JDBC, and MySQL.",
    tech: [
      "Java",
      "JSP",
      "Servlets",
      "JDBC",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    github: "https://github.com/karthik5-coder7/ZestGo-Restaurant",
    demo: "https://zestgo-restaurant.onrender.com/",
  },
  {
    title: "AI Interview",
    image:
      "https://k3-production-bucket.s3.amazonaws.com/uploads/6a233b34-dcbb-4b65-8d4f-7e20fe3d23e5_optimized.jpg",
    featured: false,
    description:
      "AI Interview is an AI-powered interview practice platform built with React Native, React Native Web, JavaScript, TypeScript, Node.js, Express.js, REST APIs, and NVIDIA AI. It generates technical questions, provides ideal answers, supports voice input, evaluates responses, and delivers personalized feedback and study recommendations.",
    tech: [
      "React Native",
      "TypeScript",
      "Node.js",
      "Express.js",
      "REST APIs",
      "NVIDIA AI",
      "JavaScript",
    ],
    github: "https://github.com/karthik5-coder7/AI-Interview-",
    demo: "https://ai-interview-website-bot.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 bg-[#0b1120] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold">Featured Projects</h2>
          <div className="w-28 h-1 bg-blue-500 rounded-full mx-auto mt-5"></div>
          <p className="text-gray-400 mt-6 text-lg max-w-3xl mx-auto">
            Some of my best projects developed using Java Full Stack
            technologies.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-700 hover:border-blue-500 hover:-translate-y-3 transition duration-500 shadow-xl"
            >
              <div className="relative">
                {project.featured && (
                  <span className="absolute top-4 left-4 bg-yellow-500 text-black px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 z-10">
                    <FaStar />
                    Featured
                  </span>
                )}

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover"
                />
              </div>

              <div className="p-8">
                <h3 className="text-3xl font-bold text-blue-400 mb-5">
                  {project.title}
                </h3>

                <p className="text-gray-300 leading-8">{project.description}</p>

                <div className="flex flex-wrap gap-3 mt-8">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-5 mt-10">
                  {/* GitHub */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  {/* Live Demo */}
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 border border-blue-500 hover:bg-blue-500 hover:text-black px-6 py-3 rounded-xl font-semibold transition"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      title="Live demo is not deployed yet"
                      className="flex items-center gap-2 border border-slate-600 text-gray-500 px-6 py-3 rounded-xl font-semibold cursor-not-allowed opacity-70"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
