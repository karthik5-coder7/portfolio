import {
  FaCode,
  FaProjectDiagram,
  FaGraduationCap,
  FaLaptopCode,
} from "react-icons/fa";

const stats = [
  {
    icon: <FaCode />,
    number: 10,
    suffix: "+",
    title: "Technologies",
  },
  {
    icon: <FaProjectDiagram />,
    number: 5,
    suffix: "+",
    title: "Projects",
  },
  {
    icon: <FaGraduationCap />,
    number: 2026,
    suffix: "",
    title: "Graduate",
  },
  {
    icon: <FaLaptopCode />,
    number: 100,
    suffix: "%",
    title: "Dedication",
  },
];

export default function Stats() {
  return (
    <section className="py-24 bg-[#0f172a] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">My Journey</h2>

          <div className="w-28 h-1 bg-blue-500 rounded-full mx-auto mt-5"></div>

          <p className="text-gray-400 mt-6 text-lg">
            Numbers that represent my learning journey.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-3xl p-10 border border-slate-700 hover:border-blue-500 hover:-translate-y-2 transition duration-300 text-center"
            >
              <div className="text-5xl text-blue-500 mb-6 flex justify-center">
                {item.icon}
              </div>

              <h2 className="text-5xl font-bold">
                {item.number}
                {item.suffix}
              </h2>

              <p className="mt-4 text-gray-400 text-lg">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
