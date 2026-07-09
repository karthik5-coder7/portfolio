import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-28 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}

        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold">Contact Me</h2>

          <div className="w-28 h-1 bg-blue-500 rounded-full mx-auto mt-5"></div>

          <p className="text-gray-400 mt-6 text-lg">
            Feel free to contact me for internships, full-time jobs or freelance
            opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left */}

          <div className="space-y-8">
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-blue-500 transition">
              <div className="flex items-center gap-5">
                <div className="bg-blue-600 p-4 rounded-xl text-2xl">
                  <FaEnvelope />
                </div>

                <div>
                  <h3 className="text-xl font-bold">Email</h3>

                  <p className="text-gray-400">
                    karthikmodemkondagalla@gmail.com
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-blue-500 transition">
              <div className="flex items-center gap-5">
                <div className="bg-green-600 p-4 rounded-xl text-2xl">
                  <FaPhone />
                </div>

                <div>
                  <h3 className="text-xl font-bold">Phone</h3>

                  <p className="text-gray-400">+91 6305309292</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-blue-500 transition">
              <div className="flex items-center gap-5">
                <div className="bg-red-500 p-4 rounded-xl text-2xl">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <h3 className="text-xl font-bold">Location</h3>

                  <p className="text-gray-400">Andhra Pradesh, India</p>
                </div>
              </div>
            </div>

            <div className="flex gap-6 pt-6">
              <a
                href="https://github.com/karthik5-coder7"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-slate-900 border border-slate-700 hover:bg-blue-600 flex justify-center items-center text-2xl transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/karthik5-coder/"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-slate-900 border border-slate-700 hover:bg-blue-600 flex justify-center items-center text-2xl transition"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* Right */}

          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-700">
            <form className="space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-blue-500 resize-none"
              ></textarea>

              <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold text-lg transition">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
