import { FaGraduationCap, FaCalendarAlt, FaUniversity } from "react-icons/fa";

const education = [
  {
    degree: "B.Tech - Information Technology",
    college: "Sri Sai Institute of Technology and Science",
    year: "2023 - 2026",
    score: "CGPA: 8.05",
  },
  {
    degree: "Diploma",
    college: "Government Polytechnic College, Rayachoti",
    year: "2020 - 2023",
    score: "Percentage: 63.01%",
  },
  {
    degree: "SSC",
    college: "Z.P. High School",
    year: "2019 - 2020",
    score: "Percentage: 99%",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-28 bg-[#0f172a] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold">Education</h2>

          <div className="w-28 h-1 bg-blue-500 rounded-full mx-auto mt-5"></div>

          <p className="text-gray-400 mt-6 text-lg">
            My academic journey and educational qualifications.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l-4 border-blue-500 ml-6">
          {education.map((item, index) => (
            <div key={index} className="relative mb-16 ml-12">
              {/* Timeline Icon */}
              <div className="absolute -left-[63px] top-4 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                <FaGraduationCap className="text-white text-sm" />
              </div>

              {/* Card */}
              <div className="bg-slate-900 rounded-3xl p-8 border border-slate-700 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300 shadow-xl">
                <h3 className="text-2xl font-bold text-blue-400">
                  {item.degree}
                </h3>

                <div className="flex items-center gap-3 mt-5 text-gray-300">
                  <FaUniversity className="text-blue-400" />
                  {item.college}
                </div>

                <div className="flex items-center gap-3 mt-4 text-gray-400">
                  <FaCalendarAlt className="text-blue-400" />
                  {item.year}
                </div>

                <div className="mt-6 inline-block px-5 py-2 rounded-full bg-blue-600 text-white font-semibold">
                  {item.score}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
