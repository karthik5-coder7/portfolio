const skills = [
  { name: "Java", value: 90, color: "bg-red-500" },
  { name: "Advanced Java", value: 88, color: "bg-orange-500" },
  { name: "JSP & Servlets", value: 90, color: "bg-blue-500" },
  { name: "React.js", value: 80, color: "bg-cyan-500" },
  { name: "JavaScript", value: 85, color: "bg-yellow-500" },
  { name: "Node.js", value: 80, color: "bg-green-500" },
  { name: "Express.js", value: 78, color: "bg-gray-500" },
  { name: "MySQL", value: 88, color: "bg-indigo-500" },
];

export default function SkillBars() {
  return (
    <section className="py-28 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">Professional Skills</h2>

          <div className="w-28 h-1 bg-blue-500 mx-auto mt-5 rounded-full"></div>

          <p className="text-gray-400 mt-6 text-lg">
            My proficiency in various programming languages and technologies.
          </p>
        </div>

        <div className="space-y-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-2xl p-6 border border-slate-700 hover:border-blue-500 transition duration-300"
            >
              <div className="flex justify-between mb-3">
                <span className="font-semibold text-lg">{skill.name}</span>

                <span className="text-blue-400 font-bold">{skill.value}%</span>
              </div>

              <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`${skill.color} h-4 rounded-full transition-all duration-1000`}
                  style={{ width: `${skill.value}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
