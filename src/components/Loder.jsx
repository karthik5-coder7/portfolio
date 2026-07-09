export default function Loader() {
  return (
    <div className="fixed inset-0 bg-black flex justify-center items-center z-[9999]">
      <div className="text-center">
        <div className="w-20 h-20 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

        <h2 className="mt-6 text-2xl text-cyan-400 font-bold">
          Loading Portfolio...
        </h2>
      </div>
    </div>
  );
}
