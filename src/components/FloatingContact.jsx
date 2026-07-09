import { FaEnvelope } from "react-icons/fa";

export default function FloatingContact() {
  return (
    <a
      href="mailto:karthikmodemkondagalla@gmail.com"
      className="fixed bottom-24 right-8 bg-cyan-500 p-4 rounded-full text-white shadow-lg hover:scale-110 transition z-50"
    >
      <FaEnvelope />
    </a>
  );
}
