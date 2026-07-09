import { FaBriefcase, FaCalendarAlt, FaCode } from "react-icons/fa";

export default function Experience() {
  return (
    <section id="experience" className="py-28 bg-[#111827] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}

        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold">Experience</h2>

          <div className="w-28 h-1 bg-blue-500 rounded-full mx-auto mt-5"></div>

          <p className="text-gray-400 mt-6 text-lg">
            My internship experience and practical development journey.
          </p>
        </div>

        {/* Timeline */}

        <div className="relative border-l-4 border-blue-500 ml-6">
          <div className="mb-16 ml-12 relative">
            {/* Timeline Dot */}

            <div className="absolute -left-[63px] top-3 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center shadow-lg">
              <FaBriefcase className="text-white text-sm" />
            </div>

            {/* Card */}

            <div className="bg-slate-900 rounded-3xl p-10 border border-slate-700 hover:border-blue-500 transition duration-300 shadow-xl">
              <span className="inline-block bg-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
                Internship
              </span>

              <h3 className="text-3xl font-bold text-blue-400 mt-6">
                Java Full Stack Developer Intern
              </h3>

              <h4 className="text-xl text-gray-300 mt-3">TAP Academy</h4>

              <div className="flex items-center gap-3 text-gray-400 mt-4">
                <FaCalendarAlt />
                January 2026 - Present
              </div>

              <ul className="mt-8 space-y-4 text-gray-300">
                <li className="flex gap-3">
                  <FaCode className="text-blue-400 mt-1" />
                  Developed responsive websites using HTML, CSS and JavaScript.
                </li>

                <li className="flex gap-3">
                  <FaCode className="text-blue-400 mt-1" />
                  Built backend applications using Java, JDBC, JSP and Servlets.
                </li>

                <li className="flex gap-3">
                  <FaCode className="text-blue-400 mt-1" />
                  Integrated MySQL database with Java applications.
                </li>

                <li className="flex gap-3">
                  <FaCode className="text-blue-400 mt-1" />
                  Worked with React.js, Node.js and Express.js.
                </li>

                <li className="flex gap-3">
                  <FaCode className="text-blue-400 mt-1" />
                  Improved debugging, problem solving and teamwork skills.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
