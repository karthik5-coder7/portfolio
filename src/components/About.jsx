import {
  FaUserGraduate,
  FaMapMarkerAlt,
  FaLanguage,
  FaCode,
} from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="py-28 bg-[#0b1120] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">About Me</h2>
          <div className="w-28 h-1 bg-blue-500 mx-auto mt-5 rounded-full"></div>
          <p className="mt-6 text-gray-400 max-w-3xl mx-auto text-lg">
            I am a passionate Java Full Stack Developer who enjoys building
            responsive web applications and continuously learning modern
            technologies.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left Side */}
          <div>
            <h3 className="text-4xl font-bold mb-8">
              KARTHIK <span className="text-blue-400">MODEM KONDAGALLA</span>
            </h3>

            <p className="text-gray-300 leading-9 text-lg">
              I am currently pursuing my B.Tech in Information Technology and
              have strong knowledge of Java Full Stack Development. I enjoy
              transforming ideas into modern, responsive, and user-friendly
              applications.
            </p>

            <p className="text-gray-300 leading-9 text-lg mt-6">
              My experience includes Java, Advanced Java, JDBC, JSP, Servlets,
              React.js, Node.js, Express.js, MySQL, HTML, CSS and JavaScript. I
              always focus on writing clean, maintainable and efficient code.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-blue-500 transition">
                <FaCode className="text-4xl text-blue-400 mb-4" />
                <h4 className="font-bold text-xl">10+</h4>
                <p className="text-gray-400 mt-2">Technologies</p>
              </div>

              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-purple-500 transition">
                <FaUserGraduate className="text-4xl text-purple-400 mb-4" />
                <h4 className="font-bold text-xl">2026</h4>
                <p className="text-gray-400 mt-2">Graduate</p>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="bg-slate-900 rounded-3xl p-10 border border-slate-700 shadow-xl">
            <h3 className="text-3xl font-bold text-blue-400 mb-8">
              Personal Information
            </h3>

            <div className="space-y-6 text-lg">
              <div className="flex justify-between border-b border-slate-700 pb-3">
                <span className="text-gray-400">Full Name</span>
                <span className="font-semibold text-right">
                  KARTHIK MODEM KONDAGALLA
                </span>
              </div>

              <div className="flex justify-between border-b border-slate-700 pb-3">
                <span className="text-gray-400">Role</span>
                <span className="font-semibold">Java Full Stack Developer</span>
              </div>

              <div className="flex justify-between border-b border-slate-700 pb-3">
                <span className="text-gray-400">Education</span>
                <span className="font-semibold">
                  B.Tech (Information Technology)
                </span>
              </div>

              <div className="flex justify-between border-b border-slate-700 pb-3">
                <span className="text-gray-400">Email</span>
                <span className="font-semibold text-right break-all">
                  karthikmodemkondagalla@gmail.com
                </span>
              </div>

              <div className="flex justify-between border-b border-slate-700 pb-3">
                <span className="text-gray-400">Phone</span>
                <span className="font-semibold">+91 6305309292</span>
              </div>

              <div className="flex justify-between border-b border-slate-700 pb-3">
                <span className="text-gray-400 flex items-center gap-2">
                  <FaMapMarkerAlt />
                  Location
                </span>

                <span className="font-semibold">Andhra Pradesh, India</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-400 flex items-center gap-2">
                  <FaLanguage />
                  Languages
                </span>

                <span className="font-semibold">English, Telugu</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
