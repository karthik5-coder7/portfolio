export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute top-10 left-10 w-80 h-80 rounded-full bg-cyan-500 opacity-20 blur-[120px]"></div>

      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-blue-600 opacity-20 blur-[120px]"></div>

      <div className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full bg-purple-600 opacity-20 blur-[150px]"></div>
    </div>
  );
}
