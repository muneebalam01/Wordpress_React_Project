export default function HeroButtons() {
  return (
    <div className="mt-8 flex justify-start gap-4 flex-wrap">
      {/* Button 1: Solid Blue */}
      <button
        className="
          px-6 py-3 rounded-full
          bg-[#003087]
          hover:bg-[#002060]
          transition text-sm font-medium text-white
        "
      >
        Video consultation
      </button>

      {/* Button 2: Transparent with border */}
      <button
        className="
          px-6 py-3 rounded-full border border-[#003087]
          hover:bg-[#003087]/10
          transition text-sm font-medium text-[#003087]
        "
      >
        Meeting in Oslo & Skiing
      </button>
    </div>
  );
}
